import { CaptchaRequestBase, CaptchaRequestBaseIn } from '../CaptchaRequestBase';

export type ArCaptchaRequestBaseIn = {
  websiteURL: string;
  websiteKey: string;
  userAgent?: string;
  isInvisible?: boolean;
} & CaptchaRequestBaseIn;

/**
 * Base ARCaptcha recognition request
 */
export abstract class ArCaptchaRequestBase extends CaptchaRequestBase {
  /**
   * Full URL of the page with the captcha.
   */
  public websiteURL!: string;

  /**
   * ARCaptcha website key (site_key).
   */
  public websiteKey!: string;

  /**
   * Browser User-Agent. Pass only the actual UA from Windows OS
   */
  public userAgent?: string;

  /**
   * true if the captcha is invisible, i.e., has a hidden confirmation field. If bot suspicion occurs, an additional verification is triggered.
   */
  public isInvisible?: boolean;

  constructor({ type, nocache, websiteURL, websiteKey, userAgent, isInvisible }: ArCaptchaRequestBaseIn) {
    super({ type, nocache });
    this.websiteURL = this.validateWebsiteURL(websiteURL);
    this.websiteKey = websiteKey;
    this.userAgent = userAgent;
    this.isInvisible = isInvisible;
  }
}
