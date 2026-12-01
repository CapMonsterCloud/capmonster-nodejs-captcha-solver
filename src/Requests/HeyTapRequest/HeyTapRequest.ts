import { TaskType } from '../../TaskType';
import { HeyTapRequestBase, HeyTapRequestBaseIn } from './HeyTapRequestBase';
import { ProxyInfo, ProxyInfoIn } from '../ProxyInfo';

export type HeyTapRequestIn = Pick<HeyTapRequestBaseIn, Exclude<keyof HeyTapRequestBaseIn, 'type' | '_class'>> & {
  proxy?: ProxyInfoIn;
};

/**
 * HeyTap recognition request.
 * {@link https://docs.capmonster.cloud/docs/captchas/heytap-task/}
 */
export class HeyTapRequest extends HeyTapRequestBase {
  public declare class: 'heytap';

  constructor({ proxy, ...argsObj }: HeyTapRequestIn) {
    super({ type: TaskType.CustomTask, _class: 'heytap', ...argsObj });

    if (proxy) {
      Object.assign(this, new ProxyInfo(proxy));
    }
  }
}
