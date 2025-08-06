import { ImageMetadataModel } from "./image-metadata-model";
import { VersionsModel } from "./versions-model";

export interface ImageModel {
    id: number;
    alt: string;
    versions: VersionsModel
    metadata?: ImageMetadataModel;
}
