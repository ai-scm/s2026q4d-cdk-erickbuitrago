import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as path from "path";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

// Aquí van lo Stacks, que son los grupos de recuros
// se inicializan y gestionan distontos servicios de AWS
// los ser vicios dentro de un Stack se crean, actualizan o eliminan juntos como una sola operación.

export class HelloCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);


    // creacion de bucket de S3 --> pertenece a este Stack, tiene un id y un objeto de configuracion con las propiedades del recurso
    const bucket = new s3.Bucket(this, 'HelloCdkBucket', {
      // configuraciín del bucket
        removalPolicy: cdk.RemovalPolicy.DESTROY, // Elimina el bucket cuando se elimina el stack
        autoDeleteObjects: true, // Elimina automáticamente los objetos dentro del bucket cuando se elimina el stack
    });


    // esta instancia es un ejemplo de un recuroso de AWS lambda
    // tiene scope para definir a que stack pertenece, un id para identificarlo y un objeto de configuracion con las propiedades del recurso
    const helloLambda = new lambda.Function(this, 'HelloLambda', {
      runtime : lambda.Runtime.PYTHON_3_12,                               //entorno de ejecucion de la funcion lambda
      code: lambda.Code.fromAsset(path.join(__dirname, "../lambda")),     //directorio donde se encuentra el codigo de la funcion lambda
      handler: "crear_archivo.lambda_handler",                            //archivo y funcion que se ejecuta cuando se invoca la funcion lambda

      environment: {                                                       //variables de entorno que se pasan a la funcion lambda
          BUCKET_NAME: bucket.bucketName,                                  //nombre del bucket de S3 que se pasa a la funcion lambda
      },

      timeout: cdk.Duration.seconds(10),                            //tiempo maximo de ejecucion de la funcion lambda
    });

    // le digo a la lambda que le de permisos para escribir en el bucket de S3, para que pueda crear archivos dentro del bucket
    bucket.grantPut(helloLambda);


    // le digo a la lambda que genere una URL publica para poder invocarla desde cualquier lugar, sin necesidad de un API Gateway ni usuario IAM de AWS
    const lambdaUrl = helloLambda.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE, //sin autenticacion
    });

    // creo un output de CloudFormation para que cuando se despliegue el stack, me muestre la URL publica de la funcion lambda en la consola de AWS
    new cdk.CfnOutput(this, 'LambdaUrl', {
      value: lambdaUrl.url,
      description: 'URL pública de la función Lambda',
    });

    // example resource
    // const queue = new sqs.Queue(this, 'HelloCdkQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  }
}
