#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { HelloCdkStack } from '../lib/hello-cdk-stack';

// aqui en bin se instancia los Stacks definidios en lib
// con los env se Define en qué cuenta de AWS y región se va a desplegar cada stack
// y se inyectan configuraciones de alto nivel o dependencias entre diferentes stacks,como pasar el ARN de una VPC creada en un stack hacia otro stack de base de datos

const app = new cdk.App();
new HelloCdkStack(app, 'HelloCdkStack', {
  /* If you don't specify 'env', this stack will be environment-agnostic.
   * Account/Region-dependent features and context lookups will not work,
   * but a single synthesized template can be deployed anywhere. */

  /* Uncomment the next line to specialize this stack for the AWS Account
   * and Region that are implied by the current CLI configuration. */
  // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },

  /* Uncomment the next line if you know exactly what Account and Region you
   * want to deploy the stack to. */
  // env: { account: '123456789012', region: 'us-east-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});

