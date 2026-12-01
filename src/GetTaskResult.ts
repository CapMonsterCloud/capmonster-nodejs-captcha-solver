import { ErrorType } from './ErrorType';
import { FunCaptchaResponse } from './Responses/FunCaptchaResponse';
import { GeeTestResponse } from './Responses/GeeTestResponse';
import { ImageToTextResponse } from './Responses/ImageToTextResponse';
import { RecaptchaV2EnterpriseResponse } from './Responses/RecaptchaV2EnterpriseResponse';
import { RecaptchaV2Response } from './Responses/RecaptchaV2Response';
import { RecaptchaV3Response } from './Responses/RecaptchaV3Response';
import { ComplexImageResponse } from './Responses/ComplexImageResponse';
import { DataDomeResponse } from './Responses/DataDomeResponse';
import { TenDIResponse } from './Responses/TenDIResponse';
import { AmazonResponse } from './Responses/AmazonResponse';
import { BasiliskResponse } from './Responses/BasiliskResponse';
import { ImpervaResponse } from './Responses/ImpervaResponse';
import { BinanceResponse } from './Responses/BinanceResponse';
import { ComplexImageRecognitionResponse } from './Responses/ComplexImageRecognitionResponse';
import { AltchaResponse } from './Responses/AltchaResponse';
import { TSPDResponse } from './Responses/TSPDResponse';
import { HuntResponse } from './Responses/HuntResponse';
import { AlibabaResponse } from './Responses/AlibabaResponse';
import { FriendlyResponse } from './Responses/FriendlyResponse';
import { FengkongCloudResponse } from './Responses/FengkongCloudResponse';
import { ArCaptchaResponse } from './Responses/ArCaptchaResponse';
import { HeyTapResponse } from './Responses/HeyTapResponse';
import { ProtonResponse } from './Responses/ProtonResponse';
import { CommonCaptchaResponse } from './Responses/CommonCaptchaResponse';

export enum TaskResultType {
  Failed = 'Failed',
  Completed = 'Completed',
  InProgress = 'InProgress',
}

export type TaskInProgress = {
  type: TaskResultType.InProgress;
};

export type TaskFailed = {
  type: TaskResultType.Failed;
  error: ErrorType;
};

export type TaskCompletedSolution =
  | FunCaptchaResponse
  | GeeTestResponse
  | ImageToTextResponse
  | RecaptchaV2EnterpriseResponse
  | RecaptchaV2Response
  | RecaptchaV3Response
  | ComplexImageResponse
  | DataDomeResponse
  | TenDIResponse
  | AmazonResponse
  | BasiliskResponse
  | ImpervaResponse
  | BinanceResponse
  | ComplexImageRecognitionResponse
  | AltchaResponse
  | TSPDResponse
  | HuntResponse
  | AlibabaResponse
  | FriendlyResponse
  | FengkongCloudResponse
  | ArCaptchaResponse
  | HeyTapResponse
  | ProtonResponse
  | CommonCaptchaResponse;

export type TaskCompleted<S extends TaskCompletedSolution> = {
  type: TaskResultType.Completed;
  solution: S;
  cost?: number;
};

export type TaskResult<S extends TaskCompletedSolution> = TaskInProgress | TaskFailed | TaskCompleted<S>;

export enum TaskResultStatus {
  processing = 'processing',
  ready = 'ready',
}

export type GetTaskResultResponse<S extends TaskCompletedSolution> = {
  errorId: number;
  errorCode: string;
  errorDescription: string | null;
  status: TaskResultStatus;
  solution: S | null;
  /**
   * Solution cost in US dollars (USD). Returned only when status is ready.
   */
  cost?: number;
};

export class GetTaskResultError extends Error {
  constructor(public errorType: ErrorType) {
    super(`Cannot create task. Error was ${errorType}`);
  }
}
