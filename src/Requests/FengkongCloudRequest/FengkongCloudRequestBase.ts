import { CaptchaRequestBase, CaptchaRequestBaseIn } from '../CaptchaRequestBase';

export type FengkongCloudMetadata = {
  /** Link to smcp.min.js. */
  apiJsUrl?: string;
};

export type FengkongCloudRequestBaseIn = {
  websiteURL: string;
  websiteKey: string;
  userAgent?: string;
  metadata?: FengkongCloudMetadata;
  _class: string;
} & CaptchaRequestBaseIn;

/**
 * Base FengkongCloud recognition request
 */
export abstract class FengkongCloudRequestBase extends CaptchaRequestBase {
  /**
   * Address of a webpage with FengkongCloud.
   */
  public websiteURL!: string;

  /**
   * FengkongCloud website key.
   */
  public websiteKey!: string;

  /**
   * Browser User-Agent. Pass only the actual UA from Windows OS
   */
  public userAgent?: string;

  /**
   * Additional metadata required to solve FengkongCloud.
   */
  public metadata?: FengkongCloudMetadata;

  /**
   * Class of captcha object
   */
  public class: string;

  constructor({ type, nocache, websiteURL, userAgent, websiteKey, metadata, _class }: FengkongCloudRequestBaseIn) {
    super({ type, nocache });
    this.websiteURL = this.validateWebsiteURL(websiteURL);
    this.websiteKey = websiteKey;
    this.userAgent = userAgent;
    this.metadata = metadata;
    this.class = _class;
  }
}
