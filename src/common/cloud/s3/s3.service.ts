import {
  DeleteObjectCommand,
  GetObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { ICloudProvider } from "../cloud.interface";

interface S3Config {
  region: string;
  credentials: {
    accessKeyId: string;
    secretAccessKey: string;
  };
}

export class S3CloudProvider implements ICloudProvider {
  private client: S3Client;

  constructor(config: S3Config) {
    this.client = new S3Client({
      region: config.region,
      credentials: config.credentials,
    });
  }

  async uploadFile(
    file: Express.Multer.File,
    path: string
  ): Promise<string> {
    const upload = new Upload({
      client: this.client,
      params: {
        Bucket: process.env.AWS_BUCKET_NAME!,
        Key: `${path}/${Date.now()}_${file.originalname}`,
        Body: file.buffer,
        ContentType: file.mimetype,
      },
    });

    const data = await upload.done();

    return data.Key as string;
  }

  async deleteFile(key: string): Promise<boolean | undefined> {
    const command = new DeleteObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME!,
      Key: key,
    });

    const { DeleteMarker } = await this.client.send(command);

    return DeleteMarker;
  }

  async getFile(key: string): Promise<NodeJS.ReadableStream | undefined> {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME!,
      Key: key,
    });

    const { Body } = await this.client.send(command);

    return Body as NodeJS.ReadableStream;
  }
}