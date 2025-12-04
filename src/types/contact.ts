export interface ContactFormData {
    organization: string;
    lastName: string;
    firstName: string;
    email: string;
    phone: string;
    approxClasses: number;
    message: string;
    wantsCallback: boolean;
}

export interface ContactFormConfig {
    defaultApproxClasses?: number;
    organizationPlaceholder?: string;
    messagePlaceholder?: string;
}