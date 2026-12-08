import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

// Aquí van lo Stacks, que son los grupos de recuros
// se inicializan y gestionan distontos servicios de AWS
// los servicios dentro de un Stack se crean, actualizan o eliminan juntos como una sola operación.

export class HelloCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // esta instancia es un ejemplo de un recuroso de AWS lambda
    // tiene scope para definir a que stack pertenece, un id para identificarlo y un objeto de configuracion con las propiedades del recurso
    const helloLambda = new lambda.Function(this, 'HelloLambda', {
      runtime : lambda.Runtime.NODEJS_20_X,     //entorno de ejecucion de la funcion lambda
      handler: "index.handler",                 //archivo y funcion que se ejecuta cuando se invoca la funcion lambda (index indica el archivo index.js y handler indica la funcion que se ejecuta)

      //codigo de la funcion lambda, en este caso se define inline, pero tambien puede ser desde un archivo o un directorio
      code: lambda.Code.fromInline(`     
        exports.handler = async function(event) {
          return {
            statusCode: 200,
            body: JSON.stringify({ message: "Hello from Lambda!" })
          }
        }
      `)
    })

    // le digo a la lambda que genere una URL publica para poder invocarla desde cualquier lugar, sin necesidad de un API Gateway ni usuario IAM de AWS
    const lambdaUrl = helloLambda.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE, //sin autenticacion
    })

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
