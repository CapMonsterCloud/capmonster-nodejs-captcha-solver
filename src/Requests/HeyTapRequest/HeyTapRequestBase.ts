import { CaptchaRequestBase, CaptchaRequestBaseIn } from '../CaptchaRequestBase';

export type HeyTapMetadata = {
  /** Subdomain of the HeyTap API server, without the https:// prefix. */
  apiServer?: string;
};

export type HeyTapRequestBaseIn = {
  websiteURL: string;
  websiteKey: string;
  userAgent?: string;
  metadata?: HeyTapMetadata;
  _class: string;
} & CaptchaRequestBaseIn;

/**
 * Base HeyTap recognition request
 */
export abstract class HeyTapRequestBase extends CaptchaRequestBase {
  /**
   * Address of a webpage with HeyTap.
   */
  public websiteURL!: string;

  /**
   * HeyTap website key.
   */
  public websiteKey!: string;

  /**
   * Browser User-Agent. Pass only the actual UA from Windows OS
   */
  public userAgent?: string;

  /**
   * Additional metadata required to solve HeyTap.
   */
  public metadata?: HeyTapMetadata;

  /**
   * Class of captcha object
   */
  public class: string;

  constructor({ type, nocache, websiteURL, userAgent, websiteKey, metadata, _class }: HeyTapRequestBaseIn) {
    super({ type, nocache });
    this.websiteURL = this.validateWebsiteURL(websiteURL);
    this.websiteKey = websiteKey;
    this.userAgent = userAgent;
    this.metadata = metadata;
    this.class = _class;
  }
}
