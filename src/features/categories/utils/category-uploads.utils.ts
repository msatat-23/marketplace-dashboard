type UploadToCloudinaryParams = {
    uploadUrl: string;
    file: File;
    apiKey: string;
    timestamp: number;
    signature: string;
    folder: string;
    publicId: string;
};

type UploadToCloudinaryResult = {
    public_id: string;
    secure_url: string;
    resource_type: string;
};

export const uploadFileToCloudinary = async (
    {
        uploadUrl,
        file,
        apiKey,
        timestamp,
        signature,
        folder,
        publicId,
    }: UploadToCloudinaryParams):
    Promise<UploadToCloudinaryResult> => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("api_key", apiKey);
    formData.append("timestamp", String(timestamp));
    formData.append("signature", signature);
    formData.append("folder", folder);
    formData.append("public_id", publicId);

    const response = await fetch(uploadUrl, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error("فشل رفع الملف إلى Cloudinary");
    }

    return response.json();
};