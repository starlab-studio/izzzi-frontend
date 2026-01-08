"use client";

import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";

import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import toast from "react-hot-toast";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { useAnalytics } from "@/hooks/useAnalytics";

interface CheckoutFormProps {
  clientSecret: string;
  onSuccess: () => void;
  onError: (error: string) => void;
  onLoadingChange?: (loading: boolean) => void;
}

export interface CheckoutFormRef {
  submit: () => Promise<void>;
  isReady: boolean;
}

const CheckoutForm = forwardRef<CheckoutFormRef, CheckoutFormProps>(
  ({ clientSecret, onSuccess, onError, onLoadingChange }, ref) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const { data: currentUser } = useCurrentUser();
    const analytics = useAnalytics();

    const [billingEmail, setBillingEmail] = useState("");
    const [lastName, setLastName] = useState("");
    const [firstName, setFirstName] = useState("");
    const [address, setAddress] = useState("");
    const [addressComplement, setAddressComplement] = useState("");
    const [city, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");
    const [country, setCountry] = useState("France");
    const [vatNumber, setVatNumber] = useState("");
    const [siret, setSiret] = useState("");

    useEffect(() => {
      if (currentUser) {
        setBillingEmail(currentUser.email || "");
        setFirstName(currentUser.firstName || "");
        setLastName(currentUser.lastName || "");
      }
    }, [currentUser]);

    useEffect(() => {
      if (!stripe) {
        return;
      }

      if (!clientSecret) {
        return;
      }

      stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
        switch (paymentIntent?.status) {
          case "succeeded":
            setMessage("Paiement réussi !");
            break;
          case "processing":
            setMessage("Votre paiement est en cours de traitement.");
            break;
          case "requires_payment_method":
            break;
          default:
            break;
        }
      });
    }, [stripe, clientSecret]);

    useEffect(() => {
      if (onLoadingChange) {
        onLoadingChange(isLoading);
      }
    }, [isLoading, onLoadingChange]);

    const handleSubmit = async () => {
      if (!stripe || !elements) {
        return;
      }

      setIsLoading(true);
      setMessage(null);

      const cardNumber = elements.getElement(CardNumberElement);
      const cardExpiry = elements.getElement(CardExpiryElement);
      const cardCvc = elements.getElement(CardCvcElement);

      if (!cardNumber || !cardExpiry || !cardCvc) {
        setIsLoading(false);
        setMessage("Les champs de carte ne sont pas prêts");
        toast.error("Les champs de carte ne sont pas prêts");
        return;
      }

      const { error: pmError, paymentMethod } =
        await stripe.createPaymentMethod({
          type: "card",
          card: cardNumber,
          billing_details: {
            email: billingEmail,
            name: `${firstName} ${lastName}`,
            address: {
              line1: address,
              line2: addressComplement,
              city: city,
              postal_code: postalCode,
              country: country === "France" ? "FR" : country,
            },
          },
        });

      if (pmError) {
        setIsLoading(false);
        setMessage(pmError.message || "Une erreur est survenue");
        toast.error(pmError.message || "Une erreur est survenue");
        return;
      }

      if (!paymentMethod) {
        setIsLoading(false);
        setMessage("Impossible de créer la méthode de paiement");
        toast.error("Impossible de créer la méthode de paiement");
        return;
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: paymentMethod.id,
          return_url: `${window.location.origin}/dashboard/admin/subscription/checkout/success`,
        }
      );

      if (error) {
        setMessage(error.message || "Une erreur est survenue lors du paiement");
        onError(error.message || "Erreur de paiement");
        toast.error(
          error.message || "Une erreur est survenue lors du paiement"
        );
        setIsLoading(false);
      } else if (paymentIntent && paymentIntent.status === "succeeded") {
        // Get subscription data from sessionStorage
        const subscriptionDataStr = sessionStorage.getItem("subscriptionData");
        if (subscriptionDataStr) {
          try {
            const subscriptionData = JSON.parse(subscriptionDataStr);
            // Track checkout completed
            analytics.billing.checkoutCompleted({
              plan: subscriptionData.planName || subscriptionData.planId,
              billingPeriod:
                subscriptionData.billingPeriod === "annual"
                  ? "yearly"
                  : "monthly",
              totalAmount: subscriptionData.totalPriceCents / 100,
              paymentMethod: "card",
            });
          } catch (e) {
            console.error("Error parsing subscription data:", e);
          }
        }
        setMessage("Paiement réussi !");
        toast.success("Paiement effectué avec succès");
        onSuccess();
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    };

    useImperativeHandle(ref, () => ({
      submit: handleSubmit,
      isReady: !!(
        stripe &&
        elements &&
        elements.getElement(CardNumberElement) &&
        elements.getElement(CardExpiryElement) &&
        elements.getElement(CardCvcElement)
      ),
    }));

    return (
      <div className="space-y-6">
        <div>
          <label className="block text-content mb-2">
            Email de facturation
          </label>
          <input
            type="email"
            value={billingEmail}
            onChange={(e) => setBillingEmail(e.target.value)}
            placeholder="yoann.coualan@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-content mb-2">Nom</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Doe"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-content mb-2">Prénom</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="John"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-content mb-4">
            Informations de carte
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-content mb-2">Numéro de carte</label>
              <div className="border border-gray-300 rounded-lg px-4 py-3 bg-white">
                <CardNumberElement
                  options={{
                    placeholder: "1234 5678 9012 3456",
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#1F2937",
                        fontFamily: "system-ui, sans-serif",
                        "::placeholder": {
                          color: "#9CA3AF",
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-content mb-2">
                  Date d'expiration
                </label>
                <div className="border border-gray-300 rounded-lg px-4 py-3 bg-white">
                  <CardExpiryElement
                    options={{
                      placeholder: "MM/AA",
                      style: {
                        base: {
                          fontSize: "16px",
                          color: "#1F2937",
                          fontFamily: "system-ui, sans-serif",
                          "::placeholder": {
                            color: "#9CA3AF",
                          },
                        },
                      },
                    }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-content mb-2">Code CVC</label>
                <div className="border border-gray-300 rounded-lg px-4 py-3 bg-white">
                  <CardCvcElement
                    options={{
                      placeholder: "123",
                      style: {
                        base: {
                          fontSize: "16px",
                          color: "#1F2937",
                          fontFamily: "system-ui, sans-serif",
                          "::placeholder": {
                            color: "#9CA3AF",
                          },
                        },
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-content mb-4">
            Adresse de facturation
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-content mb-2">Adresse</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123, rue de la Paix"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-content mb-2">
                Complément d'adresse
              </label>
              <input
                type="text"
                value={addressComplement}
                onChange={(e) => setAddressComplement(e.target.value)}
                placeholder="Étage, bâtiment..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-content mb-2">Ville</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Paris"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-content mb-2">Code postal</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="75001"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-content mb-2">Pays</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent appearance-none bg-white bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10"
              >
                <option value="France">France</option>
                <option value="Belgium">Belgique</option>
                <option value="Switzerland">Suisse</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-content mb-2">Numéro de TVA</label>
          <input
            type="text"
            value={vatNumber}
            onChange={(e) => setVatNumber(e.target.value)}
            placeholder="FR12345678901"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
        </div>

        {/* SIRET */}
        <div>
          <label className="block text-content mb-2">SIRET</label>
          <input
            type="text"
            value={siret}
            onChange={(e) => setSiret(e.target.value)}
            placeholder="123 456 789 00012"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-transparent"
          />
        </div>

        {message && (
          <div
            className={`p-4 rounded-lg text-sm ${
              message.includes("réussi") || message.includes("succès")
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    );
  }
);

CheckoutForm.displayName = "CheckoutForm";

export default CheckoutForm;
