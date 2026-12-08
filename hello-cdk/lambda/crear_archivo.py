import json
import os
from datetime import datetime, timezone
from typing import Mapping, TypedDict

import boto3

s3 = boto3.client('s3')


LambdaHeaders = TypedDict(
    "LambdaHeaders",
    {"Content-Type": str},
)


class LambdaResponse(TypedDict):
    statusCode: int
    headers: LambdaHeaders
    body: str


def lambda_handler(event: Mapping[str, object], context: object) -> LambdaResponse:
    # Aquí va la lógica de la función Lambda

    # Obtener el nombre del bucket desde la variable de entorno
    bucket_name: str = os.environ['BUCKET_NAME']

    # Generar un nombre de archivo único basado en la fecha y hora actual
    timestamp: str = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    object_key: str = f"notas/nota-{timestamp}.txt"

    # Crear el contenido del archivo
    contenido: str = (
        f"Archivo generado desde AWS Lambda (Python)\n"
        f"Fecha UTC: {timestamp}\n"
        f"Detalle: !Hola mundoo¡\n"
    )

    # Subir el archivo al bucket de S3
    s3.put_object(
        Bucket=bucket_name,
        Key=object_key,
        Body=contenido.encode("utf-8"),
        ContentType='text/plain; charset=utf-8'
    )

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({
            "message": "Archivo creado y subido a S3",
            "bucket": bucket_name,
            "key": object_key,
        }),
    }