"use client";

import HashtagSection from "@/components/layouts/hashtag";

export default function LegalNotice() {
  return (
    <main className="pt-16 md:pt-24">
      <header className="py-2">
        <div className="max-w-[714px] mx-auto px-4 text-center">
          <h1 className="font-title text-subtitle leading-[100%] text-content mb-6">
            Mentions légales
          </h1>
          <p className="font-content text-base leading-[100%] text-left text-content">
            Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance en l'économie numérique, il est précisé aux utilisateurs du site izzzi l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi.
          </p>
        </div>
      </header>

      <section className="py-2 bg-white">
        <div className="max-w-[714px] mx-auto px-4 space-y-6 font-content text-base leading-[100%] text-content">
          <section>
            <h2 className="font-title text-[18px] leading-[100%] text-content mb-4">
              Edition du site
            </h2>
            <p className="mb-4">
              Le présent site, accessible à l'URL www.izzzi.io (le « Site »), est édité par :<br />
              Jedy formation , société au capital de 1000 euros, inscrite au R.C.S. de PARIS sous le numéro Paris B 842017196, dont le siège social est situé au 5 rue de charonne, 75011 Paris, représenté(e) par Jeremy Serval dûment habilité(e)
            </p>
            <p>
              Le numéro individuel TVA de l'éditeur est : FR07842017196.
            </p>
          </section>
          
          <section>
            <h2 className="font-title text-[18px] leading-[100%] text-content mb-4">
              Hébergement
            </h2>
            <p>
              Le Site est hébergé par la société OVH SAS, situé 2 rue Kellermann - BP 80157 - 59053 Roubaix Cedex 1, (contact téléphonique ou email : 1007).
            </p>
          </section>
          
          <section>
            <h2 className="font-title text-[18px] leading-[100%] text-content mb-4">
              Directeur de publication
            </h2>
            <p>
              Le Directeur de la publication du Site est Jeremy Serval .
            </p>
          </section>
          
          <section>
            <h2 className="font-title text-[18px] leading-[100%] text-content mb-4">
              Nous contacter
            </h2>
            <div className="space-y-2">
              <p>Par téléphone : +33610383288</p>
              <p>Par email : hello@izzzi.io</p>
              <p>Par courrier : 5 rue de charonne, 75011 Paris</p>
            </div>
          </section>
          
          <section>
            <h2 className="font-title text-[18px] leading-[100%] text-content mb-4">
              Données personnelles
            </h2>
            <p>
              Le traitement de vos données à caractère personnel est régi par notre Charte du respect de la vie privée, disponible depuis la section "Charte de Protection des Données Personnelles", conformément au Règlement Général sur la Protection des Données 2016/679 du 27 avril 2016 («RGPD»).
            </p>
          </section>
        </div>
      </section>
      <HashtagSection />
    </main>
  );
}