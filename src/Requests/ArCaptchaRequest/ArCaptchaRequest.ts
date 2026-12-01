import { TaskType } from '../../TaskType';
import { ArCaptchaRequestBase, ArCaptchaRequestBaseIn } from './ArCaptchaRequestBase';
import { ProxyInfo, ProxyInfoIn } from '../ProxyInfo';

export type ArCaptchaRequestIn = Pick<ArCaptchaRequestBaseIn, Exclude<keyof ArCaptchaRequestBaseIn, 'type'>> & { proxy?: ProxyInfoIn };
/**
 * ARCaptcha recognition request.
 * {@link https://docs.capmonster.cloud/docs/captchas/arcaptcha-task/}
 */
export class ArCaptchaRequest extends ArCaptchaRequestBase {
  constructor({ proxy, ...restArgsObj }: ArCaptchaRequestIn) {
    super({ type: TaskType.ArCaptchaTask, ...restArgsObj });

    if (proxy) {
      Object.assign(this, new ProxyInfo(proxy));
    }
  }
}
