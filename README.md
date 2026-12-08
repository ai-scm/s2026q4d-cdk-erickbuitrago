# AWS CDK: Lambda y S3

## Contexto

Este proyecto crea con AWS CDK un stack de infraestructura. El stack inicializa un bucket de Amazon S3 y una función AWS Lambda. Al recibir una solicitud HTTP en su URL pública, la función genera un archivo `.txt` con la fecha y hora UTC y lo guarda en el bucket, bajo la ruta `notas/`.

La función está en `hello-cdk/lambda/crear_archivo.py`, separada del código TypeScript de infraestructura. En el stack, `lambda.Code.fromAsset(...)` indica la carpeta que contiene el código y `handler: "crear_archivo.lambda_handler"` especifica el archivo Python y la función que Lambda debe ejecutar. El nombre del bucket se inyecta como variable de entorno (`BUCKET_NAME`) en vez de escribirlo directamente en Python. El código de la función usa el SDK de AWS para Python, `boto3`, para llamar a S3 y subir el archivo.

## Organización de CDK

- **`hello-cdk/bin/`** contiene el punto de entrada de la aplicación. Allí se crea el objeto `App` del CDK y se instancian los stacks definidos en `lib/`. Este nivel permite centralizar varios stacks y coordinar su despliegue y sus dependencias, por ejemplo, pasando referencias de recursos entre ellos. En `bin/hello-cdk.ts`, la cuenta y región de despliegue se toman de `CDK_DEFAULT_ACCOUNT` y `CDK_DEFAULT_REGION`.
- **`hello-cdk/lib/`** contiene los stacks. Se recomienda un archivo por stack; cada stack es una clase que extiende `cdk.Stack`. Dentro de su constructor se inicializan los recursos de AWS que pertenecen a ese stack.
- **`hello-cdk/lambda/`** mantiene aparte el código fuente de las funciones Lambda.

Los constructos de servicios suelen inicializarse con tres argumentos: `scope` (el constructo padre al que pertenecen, aquí el stack), `id` (un identificador `string` dentro del scope) y `props` (un objeto de configuración tipado). Las propiedades de `props` dependen del servicio: una función Lambda configura, entre otras cosas, el runtime, el handler, el código, el timeout y las variables de entorno; un bucket tiene sus propias opciones.

## Permisos, URL y salida

Los constructos del CDK incluyen métodos `grant...` para conceder permisos IAM con alcance sobre los recursos. En este stack, `bucket.grantPut(helloLambda)` permite que la función escriba objetos en el bucket. Otros ejemplos son `bucket.grantRead(helloLambda)` para lectura, `bucket.grantDelete(helloLambda)` para borrado y `queue.grantSendMessages(helloLambda)` para permitir enviar mensajes a una cola SQS. Estos ejemplos no agregan recursos ni permisos al stack actual.

`helloLambda.addFunctionUrl({ authType: lambda.FunctionUrlAuthType.NONE })` crea una Function URL invocable públicamente sin autenticación IAM. `CfnOutput` publica la URL como salida de CloudFormation para consultarla después del despliegue. Al ser pública, cualquier persona que conozca la URL puede invocarla.

> **Importante:** el bucket está configurado para eliminarse junto con el stack y para borrar automáticamente sus objetos. `cdk destroy` elimina también los archivos generados.

## Instalación y uso

Consulta la [guía de instalación y uso](hello-cdk/instalacion-y-uso.md) para configurar las credenciales, preparar las variables de entorno, sintetizar y desplegar el stack.
