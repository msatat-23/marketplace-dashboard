export type SignUploadPayload = {
    purpose: "category-icon";
    entityId: string;
    fileName: string;
    mimeType: string;
    fileSize: number;
};

export type SignUploadResponse = {
    success: boolean;
    data: {
        cloudName: string;
        apiKey: string;
        timestamp: number;
        signature: string;
        folder: string;
        publicId: string;
        resourceType: string;
        uploadUrl: string;
        purpose: string;
        entityId: string | null;
        constraints: {
            allowedMimeTypes: string[];
            maxFileSize: number;
        };
    };
};

export type ConfirmUploadPayload = {
    purpose: "category-icon";
    entityId: string;
    publicId: string;
    secureUrl: string;
    resourceType: string;
};

export type ConfirmUploadResponse = {
    success: boolean;
    message: string;
    data: {
        purpose: string;
        entityId: string;
        secureUrl: string;
    };
};