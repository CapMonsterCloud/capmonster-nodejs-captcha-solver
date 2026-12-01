import { CaptchaRequestBase, CaptchaRequestBaseIn } from '../CaptchaRequestBase';

export type ProtonMetadata = {
  /** Token from the response. */
  HumanVerificationToken: string;
  /** Action on the site. */
  pageAction: 'login' | 'signup';
};

export type ProtonRequestBaseIn = {
  websiteURL: string;
  userAgent?: string;
  metadata: ProtonMetadata;
  _class: string;
} & CaptchaRequestBaseIn;

/**
 * Base Proton Captcha recognition request
 */
export abstract class ProtonRequestBase extends CaptchaRequestBase {
  /**
   * Address of a webpage with Proton Captcha.
   */
  public websiteURL!: string;

  /**
   * Browser User-Agent. Pass only the actual UA from Windows OS
   */
  public userAgent?: string;

  /**
   * Additional metadata required to solve Proton Captcha.
   */
  public metadata!: ProtonMetadata;

  /**
   * Class of captcha object
   */
  public class: string;

  constructor({ type, nocache, websiteURL, userAgent, metadata, _class }: ProtonRequestBaseIn) {
    super({ type, nocache });
    this.websiteURL = this.validateWebsiteURL(websiteURL);
    this.userAgent = userAgent;
    this.metadata = metadata;
    this.class = _class;
  }
}
