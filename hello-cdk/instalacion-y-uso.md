# Instalación y uso

Los comandos de esta guía se ejecutan desde el directorio `hello-cdk`:

```bash
cd hello-cdk
```

## Requisitos e instalación

Instala Node.js y npm, además de la AWS CLI. Instala AWS CDK CLI globalmente y verifica la instalación:

```bash
npm install -g aws-cdk
cdk --version
```

Instala las dependencias del proyecto:

```bash
npm install
```

CDK no administra una sesión de usuario independiente: usa las credenciales configuradas para las herramientas de AWS. `CDK_DEFAULT_ACCOUNT` y `CDK_DEFAULT_REGION` indican la cuenta y región de destino, pero no son credenciales ni sustituyen el inicio de sesión. Para un usuario IAM, configura las credenciales con `aws configure`; si tu organización usa IAM Identity Center, configura un perfil SSO y autentícate con `aws sso login --profile your-profile-name`. Usa el mismo perfil para consultar la cuenta y desplegar.

## Variables de entorno

Crea tu archivo local a partir del ejemplo y reemplaza los valores de muestra:

```bash
cp .env.example .env
```

El archivo `.env.example` contiene:

```dotenv
CDK_DEFAULT_ACCOUNT=123456789012
CDK_DEFAULT_REGION=us-east-1
```

El archivo `.env` está excluido de Git. `bin/hello-cdk.ts` sí lee estas claves mediante `process.env`, pero Node.js y CDK no cargan automáticamente un archivo `.env`. En Bash, exporta sus valores en la terminal antes de ejecutar los comandos CDK:

```bash
set -a
source .env
set +a
```

Mantén esa terminal abierta mientras ejecutas los siguientes pasos. Si usas un perfil AWS con nombre, activa ese perfil también:

```bash
export AWS_PROFILE=your-profile-name
```

### Consultar cuenta y región

Para obtener el ID de cuenta de AWS asociado al perfil predeterminado:

```bash
aws sts get-caller-identity --query "Account" --output text
```

Con un perfil con nombre:

```bash
aws sts get-caller-identity --profile your-profile-name --query "Account" --output text
```

Para consultar la región configurada en el perfil predeterminado:

```bash
aws configure get region
```

Con un perfil con nombre:

```bash
aws configure get region --profile your-profile-name
```

Copia esos valores en `CDK_DEFAULT_ACCOUNT` y `CDK_DEFAULT_REGION` en `.env`.

## Preparar y desplegar

Inicializa los recursos necesarios para CDK en la cuenta y región configuradas:

```bash
cdk bootstrap
```

Sintetiza el stack en una plantilla de CloudFormation:

```bash
cdk synth
```

Si la síntesis tiene éxito, CDK muestra una plantilla YAML en la salida estándar y guarda la plantilla sintetizada en formato JSON dentro de `cdk.out/`. Para este proyecto, se recomienda desplegar con CDK, porque además de la plantilla debe publicar los archivos de la función Lambda como assets. Un despliegue manual desde la consola de CloudFormation requiere que esos assets estén publicados y accesibles.

Despliega el stack:

```bash
cdk deploy
```

La CLI muestra el progreso y, al finalizar, la salida `LambdaUrl` con la URL pública. También puedes consultarla en las salidas del stack en la consola de CloudFormation. Invoca la función con:

```bash
curl https://<api-id>.lambda-url.<Region>.on.aws/
```

La respuesta indica que el archivo se creó; el `.txt` queda en el bucket S3, bajo `notas/`. Puedes verificarlo en la consola de S3.

## Revisar cambios y eliminar el stack

Después de modificar el código de infraestructura, compara el stack desplegado con los cambios locales:

```bash
cdk diff
```

Si los cambios son los esperados, aplícalos:

```bash
cdk deploy
```

Para eliminar el stack y sus recursos:

```bash
cdk destroy
```

Confirma la operación cuando CDK lo solicite. **Esta configuración elimina también el bucket y todos sus objetos**, incluidos los archivos `.txt` generados.
