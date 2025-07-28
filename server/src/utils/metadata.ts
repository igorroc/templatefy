import { fileTypeFromBuffer } from "file-type";

export const isMetadataImg = async (values: ArrayBuffer) => {
	const buffer = new Uint8Array(values);

	const type = await fileTypeFromBuffer(buffer);

	return !(!type || !type.mime.startsWith("image/"));
};

export const isMetadataPdf = async (values: ArrayBuffer) => {
	const buffer = new Uint8Array(values);

	const type = await fileTypeFromBuffer(buffer);

	return !(!type || type.mime !== "application/pdf");
};
