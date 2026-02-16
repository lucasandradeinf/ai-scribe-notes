import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../infra/s3.client";
import { v4 as uuid } from "uuid";
import fs from "fs";

export class StorageService {
  async uploadFile(filePath: string, mimeType: string) {
    const fileContent = fs.readFileSync(filePath);

    const key = `audio/${uuid()}.wav`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET!,
        Key: key,
        Body: fileContent,
        ContentType: mimeType,
      })
    );

    return `https://${process.env.AWS_S3_BUCKET}.s3.amazonaws.com/${key}`;
  }
}
