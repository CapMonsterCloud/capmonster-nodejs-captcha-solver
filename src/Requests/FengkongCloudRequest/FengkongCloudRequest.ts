import { TaskType } from '../../TaskType';
import { FengkongCloudRequestBase, FengkongCloudRequestBaseIn } from './FengkongCloudRequestBase';
import { ProxyInfo, ProxyInfoIn } from '../ProxyInfo';

export type FengkongCloudRequestIn = Pick<FengkongCloudRequestBaseIn, Exclude<keyof FengkongCloudRequestBaseIn, 'type' | '_class'>> & {
  proxy?: ProxyInfoIn;
};

/**
 * FengkongCloud recognition request.
 * {@link https://docs.capmonster.cloud/docs/captchas/fengkongcloud-task/}
 */
export class FengkongCloudRequest extends FengkongCloudRequestBase {
  public declare class: 'fengkongcloud';

  constructor({ proxy, ...argsObj }: FengkongCloudRequestIn) {
    super({ type: TaskType.CustomTask, _class: 'fengkongcloud', ...argsObj });

    if (proxy) {
      Object.assign(this, new ProxyInfo(proxy));
    }
  }
}
