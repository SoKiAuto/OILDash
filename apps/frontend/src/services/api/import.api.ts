const API_URL =
  "http://localhost:4100";

interface UploadBackupPayload {

  deviceId: string;

  file: File;

}

export async function
uploadBackup({

  deviceId,
  file

}: UploadBackupPayload) {

  const formData =
    new FormData();

  formData.append(
    "deviceId",
    deviceId
  );

  formData.append(
    "file",
    file
  );

  const res =
    await fetch(

      `${API_URL}/import/backup`,

      {

        method: "POST",

        body: formData

      }

    );

  if (!res.ok) {

    const err =
      await res.json();

    throw new Error(

      err.message ||

      "Backup import failed"

    );

  }

  return res.json();

}