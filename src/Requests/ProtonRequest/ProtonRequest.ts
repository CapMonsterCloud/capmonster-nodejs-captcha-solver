import { TaskType } from '../../TaskType';
import { ProtonRequestBase, ProtonRequestBaseIn } from './ProtonRequestBase';
import { ProxyInfo, ProxyInfoIn } from '../ProxyInfo';

export type ProtonRequestIn = Pick<ProtonRequestBaseIn, Exclude<keyof ProtonRequestBaseIn, 'type' | '_class'>> & {
  proxy: ProxyInfoIn;
};

/**
 * Proton Captcha recognition request (proxy is required).
 * {@link https://docs.capmonster.cloud/docs/captchas/proton-task/}
 */
export class ProtonRequest extends ProtonRequestBase {
  public declare class: 'proton';

  constructor({ proxy, ...argsObj }: ProtonRequestIn) {
    super({ type: TaskType.CustomTask, _class: 'proton', ...argsObj });

    Object.assign(this, new ProxyInfo(proxy));
  }
}
