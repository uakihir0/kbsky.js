import {
  PLCDirectoryFactory$instance1691cxe01p24n as PLCDirectoryFactory$instance,
  ATProtocolFactory$instanceun5hk4wa06oq as ATProtocolFactory$instance,
  BlueskyFactory$instance3drg6e5bcy9jo as BlueskyFactory$instance,
  ATProtocolTypes$instance3jebywly60wi8 as ATProtocolTypes$instance,
  BlueskyTypes$instance3qxyl2gzydn4s as BlueskyTypes$instance,
} from './kbsky-core.mjs';
import { ATProtocolStreamFactory$instance23bvvt9i99fv3 as ATProtocolStreamFactory$instance } from './kbsky-stream.mjs';
import {
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  defineProp3ur6h3slcvq4x as defineProp,
  VOID3gxj6tk5isa35 as VOID,
} from './kotlin-kotlin-stdlib.mjs';
import './kotlin-kotlin-stdlib.mjs';
import './ktor-ktor-client-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class BskyFactory$Companion {
  getPLCDirectoryFactory() {
    return PLCDirectoryFactory$instance;
  }
  getATProtocolStreamFactory() {
    return ATProtocolStreamFactory$instance;
  }
  getATProtocolFactory() {
    return ATProtocolFactory$instance;
  }
  getBlueskyFactory() {
    return BlueskyFactory$instance;
  }
  getATProtocolTypes() {
    return ATProtocolTypes$instance;
  }
  getBlueSkyTypes() {
    return BlueskyTypes$instance;
  }
}
class BskyFactory {
  stream(apiUri, streamUri) {
    return ATProtocolStreamFactory$instance.instanceFromUri(apiUri, streamUri);
  }
  bluesky(uri) {
    return BlueskyFactory$instance.instanceFromUri(uri);
  }
  atproto(uri) {
    return ATProtocolFactory$instance.instanceFromUri(uri);
  }
  plc() {
    return PLCDirectoryFactory$instance.instance();
  }
  plcFromUri(uri) {
    return PLCDirectoryFactory$instance.instanceFromUri(uri);
  }
}
//endregion
var BskyFactory$Companion$instance;
function BskyFactory$Companion$getInstance() {
  return BskyFactory$Companion$instance;
}
//region block: post-declaration
initMetadataForCompanion(BskyFactory$Companion);
initMetadataForClass(BskyFactory, 'BskyFactory', BskyFactory);
//endregion
//region block: init
BskyFactory$Companion$instance = new BskyFactory$Companion();
//endregion
//region block: exports
defineProp(BskyFactory, 'Companion', BskyFactory$Companion$getInstance, VOID, true);
export {
  BskyFactory as BskyFactory,
};
//endregion

//# sourceMappingURL=kbsky-all.mjs.map
