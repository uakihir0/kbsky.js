import {
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  VOID3gxj6tk5isa35 as VOID,
  getStringHashCode26igk1bx568vk as getStringHashCode,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  emptyList1g2z5xcrvp2zy as emptyList,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  toString1pkumu07cwy4m as toString,
  hashCodeq5arwsb9dgti as hashCode,
  equals2au1ep9vhcato as equals,
  protoOf180f3jzyo7rfj as protoOf,
  toHexString5bhtjxqec7ow as toHexString,
  ArrayList3it5z8td81qkl as ArrayList,
  charSequenceLength3278n89t01tmv as charSequenceLength,
  charSequenceGet1vxk1y5n17t1z as charSequenceGet,
  Char19o2r8palgjof as Char,
  to2cs3ny02qtbcb as to,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  until1jbpn0z3f8lbg as until,
  substring2pnd9wgs9hwtx as substring,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  isInterface3d6p8outrmvmk as isInterface,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  split2bvyvnrlcifjv as split,
  take3onnpy6q7ctcz as take,
  copyToArray2j022khrow2yi as copyToArray,
  println2shhhgwwt4c61 as println,
  Exceptiondt2hlxn7j7vw as Exception,
  printStackTrace18lnx7a39cni as printStackTrace,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  promisify1z0ncraq1ipzh as promisify,
  await3n7kedgocftsv as await_0,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  createThis2j2avj17cvnv2 as createThis,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  LazyThreadSafetyMode$PUBLICATION$getInstance23f213579at67 as LazyThreadSafetyMode$PUBLICATION$getInstance,
  lazy1261dae0bgscp as lazy,
  toString30pk9tzaqopn as toString_0,
} from './kotlin-kotlin-stdlib.mjs';
import {
  ATProtocolConfig30bbb1gj7trou as ATProtocolConfig,
  Service$BSKY_NETWORK$getInstanceezz65pj0es88 as Service$BSKY_NETWORK$getInstance,
  toMappedJsondipekar19jef as toMappedJson,
  addParam376b888wfin4l as addParam,
  MapRequest2vm46zr2igv5e as MapRequest,
  RepoGetRecordRequest12sssrl1p80cm as RepoGetRecordRequest,
  ATProtocolImpl2hdun0rm126ks as ATProtocolImpl,
} from './kbsky-core.mjs';
import { Cbor2f4m7hu7pld6l as Cbor } from './kotlinx-serialization-kotlinx-serialization-cbor.mjs';
import {
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
  decodeFromHexStringteg6eww8pz9e as decodeFromHexString,
  PluginGeneratedSerialDescriptorqdzeg5asqhfg as PluginGeneratedSerialDescriptor,
  StringSerializer$getInstance1p9zda6r6kb23 as StringSerializer$getInstance,
  UnknownFieldExceptiona60e3a6v1xqo as UnknownFieldException,
  get_nullable197rfua9r7fsz as get_nullable,
  typeParametersSerializers2likxjr48tr7y as typeParametersSerializers,
  GeneratedSerializer1f7t7hssdd2ws as GeneratedSerializer,
  throwMissingFieldException2cmke0v3ynf14 as throwMissingFieldException,
  SerializableWithd2dap36updxd as SerializableWith,
  ArrayListSerializer7k5wnrulb3y6 as ArrayListSerializer,
  IntSerializer$getInstance3jyhns9ue706g as IntSerializer$getInstance,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import { WebsocketRequest38pjwt1m63ieg as WebsocketRequest } from './khttpclient.mjs';
import { Urlowwyg1lanrqp as Url } from './ktor-ktor-http.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class ATProtocolStream {}
class ATProtocolStreamConfig extends ATProtocolConfig {
  constructor(firehoseUri) {
    firehoseUri = firehoseUri === VOID ? Service$BSKY_NETWORK$getInstance().v4q_1 : firehoseUri;
    super();
    this.firehoseUri = firehoseUri;
  }
  w89(_set____db54di) {
    this.firehoseUri = _set____db54di;
  }
  x89() {
    return this.firehoseUri;
  }
  ml() {
    return this.firehoseUri;
  }
  v6c(firehoseUri) {
    return new ATProtocolStreamConfig(firehoseUri);
  }
  copy(firehoseUri, $super) {
    firehoseUri = firehoseUri === VOID ? this.firehoseUri : firehoseUri;
    return $super === VOID ? this.v6c(firehoseUri) : $super.v6c.call(this, firehoseUri);
  }
  toString() {
    return 'ATProtocolStreamConfig(' + 'firehoseUri=' + this.firehoseUri + ')';
  }
  hashCode() {
    return getStringHashCode(this.firehoseUri);
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof ATProtocolStreamConfig))
      return false;
    if (!(this.firehoseUri === other.firehoseUri))
      return false;
    return true;
  }
}
class ATProtocolStreamFactory {
  instanceFromUri(pdsUri, firehoseUri) {
    // Inline function 'kotlin.also' call
    var this_0 = new ATProtocolStreamConfig();
    this_0.pdsUri = pdsUri;
    this_0.firehoseUri = firehoseUri;
    return new ATProtocolStreamImpl(this_0);
  }
  y89(config) {
    return new ATProtocolStreamImpl(config);
  }
  instanceFromConfig(config, $super) {
    config = config === VOID ? new ATProtocolStreamConfig() : config;
    return $super === VOID ? this.y89(config) : $super.y89.call(this, config);
  }
}
class SyncResource {}
class SyncSubscribeReposRequest {
  constructor(cursor, filter) {
    cursor = cursor === VOID ? null : cursor;
    var tmp;
    if (filter === VOID) {
      // Inline function 'kotlin.collections.listOf' call
      tmp = emptyList();
    } else {
      tmp = filter;
    }
    filter = tmp;
    this.cursor = cursor;
    this.filter = filter;
  }
  r5e(_set____db54di) {
    this.cursor = _set____db54di;
  }
  s5e() {
    return this.cursor;
  }
  z89(_set____db54di) {
    this.filter = _set____db54di;
  }
  c5i() {
    return this.filter;
  }
  toMap() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    // Inline function 'kotlin.also' call
    var this_0 = LinkedHashMap.r7();
    this.addParam(this_0, 'cursor', this.cursor);
    return this_0;
  }
  ml() {
    return this.cursor;
  }
  nl() {
    return this.filter;
  }
  a8a(cursor, filter) {
    return new SyncSubscribeReposRequest(cursor, filter);
  }
  copy(cursor, filter, $super) {
    cursor = cursor === VOID ? this.cursor : cursor;
    filter = filter === VOID ? this.filter : filter;
    return $super === VOID ? this.a8a(cursor, filter) : $super.a8a.call(this, cursor, filter);
  }
  toString() {
    return 'SyncSubscribeReposRequest(' + 'cursor=' + this.cursor + ', ' + 'filter=' + toString(this.filter) + ')';
  }
  hashCode() {
    var result = this.cursor == null ? 0 : getStringHashCode(this.cursor);
    result = imul(result, 31) + hashCode(this.filter) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof SyncSubscribeReposRequest))
      return false;
    if (!(this.cursor == other.cursor))
      return false;
    if (!equals(this.filter, other.filter))
      return false;
    return true;
  }
}
class SyncStreamClient {
  constructor(atproto, uri, filter) {
    var tmp;
    if (filter === VOID) {
      // Inline function 'kotlin.collections.listOf' call
      tmp = emptyList();
    } else {
      tmp = filter;
    }
    filter = tmp;
    this.atproto = atproto;
    this.uri = uri;
    this.filter = filter;
    this.client = new WebsocketRequest();
    this.isOpen = false;
    this.h8a_1 = null;
    this.i8a_1 = null;
    this.j8a_1 = null;
    this.k8a_1 = null;
    this.client.r4q(this.uri);
    this.client.j4q_1 = SyncStreamClient$SyncStreamClient$slambda(this);
    this.client.k4q_1 = SyncStreamClient$SyncStreamClient$lambda(this);
    this.client.l4q_1 = SyncStreamClient$SyncStreamClient$lambda_0(this);
  }
  g80() {
    return this.atproto;
  }
  d5g() {
    return this.uri;
  }
  c5i() {
    return this.filter;
  }
  o8a(_set____db54di) {
    this.client = _set____db54di;
  }
  p8a() {
    return this.client;
  }
  q8a(_set____db54di) {
    this.isOpen = _set____db54di;
  }
  r8a() {
    return this.isOpen;
  }
  eventCallback(callback) {
    // Inline function 'kotlin.also' call
    this.h8a_1 = callback;
    return this;
  }
  openedCallback(callback) {
    // Inline function 'kotlin.also' call
    this.i8a_1 = callback;
    return this;
  }
  closedCallback(callback) {
    // Inline function 'kotlin.also' call
    this.j8a_1 = callback;
    return this;
  }
  errorCallback(callback) {
    // Inline function 'kotlin.also' call
    this.k8a_1 = callback;
    return this;
  }
  *s8a($completion) {
    yield* this.client.s4q($completion);
    return Unit$instance;
  }
  open() {
    return promisify(($completion) => this.s8a($completion));
  }
  *t8a($completion) {
    if (this.open === protoOf(SyncStreamClient).open)
      yield* this.s8a($completion);
    else
      yield* await_0(this.open(), $completion);
    return Unit$instance;
  }
  close() {
    this.client.x8();
  }
}
class StreamOp$Companion {}
class StreamOp$$serializer {
  constructor() {
    StreamOp$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.com.atproto.model.StreamOp', this, 2);
    tmp0_serialDesc.w17('action', true);
    tmp0_serialDesc.w17('path', true);
    this.u8a_1 = tmp0_serialDesc;
  }
  v8a(encoder, value) {
    var tmp0_desc = this.u8a_1;
    var tmp1_output = encoder.l10(tmp0_desc);
    if (tmp1_output.j12(tmp0_desc, 0) ? true : !(value.f8a_1 == null)) {
      tmp1_output.f12(tmp0_desc, 0, StringSerializer$getInstance(), value.f8a_1);
    }
    if (tmp1_output.j12(tmp0_desc, 1) ? true : !(value.g8a_1 == null)) {
      tmp1_output.f12(tmp0_desc, 1, StringSerializer$getInstance(), value.g8a_1);
    }
    tmp1_output.m10(tmp0_desc);
  }
  cw(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.v8a(encoder, tmp instanceof StreamOp ? tmp : THROW_CCE());
  }
  dw(decoder) {
    var tmp0_desc = this.u8a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.l10(tmp0_desc);
    if (tmp6_input.b11()) {
      tmp4_local0 = tmp6_input.z10(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.z10(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.c11(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.z10(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.z10(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException.sx(tmp2_index);
        }
      }
    tmp6_input.m10(tmp0_desc);
    return StreamOp.w8a(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  }
  bw() {
    return this.u8a_1;
  }
  l18() {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  }
}
class StreamOp {
  constructor(action, path) {
    action = action === VOID ? null : action;
    path = path === VOID ? null : path;
    this.f8a_1 = action;
    this.g8a_1 = path;
  }
  toString() {
    return 'StreamOp(' + 'action=' + this.f8a_1 + ', ' + 'path=' + this.g8a_1 + ')';
  }
  hashCode() {
    var result = this.f8a_1 == null ? 0 : getStringHashCode(this.f8a_1);
    result = imul(result, 31) + (this.g8a_1 == null ? 0 : getStringHashCode(this.g8a_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof StreamOp))
      return false;
    if (!(this.f8a_1 == other.f8a_1))
      return false;
    if (!(this.g8a_1 == other.g8a_1))
      return false;
    return true;
  }
  static w8a(seen0, action, path, serializationConstructorMarker) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StreamOp$$serializer$getInstance().u8a_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.f8a_1 = null;
    else
      $this.f8a_1 = action;
    if (0 === (seen0 & 2))
      $this.g8a_1 = null;
    else
      $this.g8a_1 = path;
    return $this;
  }
}
class StreamRoot$Companion {
  constructor() {
    StreamRoot$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.x8a_1 = [null, null, lazy(tmp, StreamRoot$Companion$StreamRoot$Companion$$childSerializers$_anonymous__c9y3te), null];
  }
}
class StreamRoot$$serializer {
  constructor() {
    StreamRoot$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kbsky.stream.entity.com.atproto.model.StreamRoot', this, 4);
    tmp0_serialDesc.w17('op', true);
    tmp0_serialDesc.w17('repo', true);
    tmp0_serialDesc.w17('ops', true);
    tmp0_serialDesc.w17('t', true);
    this.y8a_1 = tmp0_serialDesc;
  }
  z8a(encoder, value) {
    var tmp0_desc = this.y8a_1;
    var tmp1_output = encoder.l10(tmp0_desc);
    var tmp2_cached = StreamRoot$Companion$getInstance().x8a_1;
    if (tmp1_output.j12(tmp0_desc, 0) ? true : !(value.b8a_1 == null)) {
      tmp1_output.f12(tmp0_desc, 0, IntSerializer$getInstance(), value.b8a_1);
    }
    if (tmp1_output.j12(tmp0_desc, 1) ? true : !(value.c8a_1 == null)) {
      tmp1_output.f12(tmp0_desc, 1, StringSerializer$getInstance(), value.c8a_1);
    }
    if (tmp1_output.j12(tmp0_desc, 2) ? true : !(value.d8a_1 == null)) {
      tmp1_output.f12(tmp0_desc, 2, tmp2_cached[2].b5(), value.d8a_1);
    }
    if (tmp1_output.j12(tmp0_desc, 3) ? true : !(value.e8a_1 == null)) {
      tmp1_output.f12(tmp0_desc, 3, StringSerializer$getInstance(), value.e8a_1);
    }
    tmp1_output.m10(tmp0_desc);
  }
  cw(encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z8a(encoder, tmp instanceof StreamRoot ? tmp : THROW_CCE());
  }
  dw(decoder) {
    var tmp0_desc = this.y8a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.l10(tmp0_desc);
    var tmp9_cached = StreamRoot$Companion$getInstance().x8a_1;
    if (tmp8_input.b11()) {
      tmp4_local0 = tmp8_input.z10(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.z10(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.z10(tmp0_desc, 2, tmp9_cached[2].b5(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.z10(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.c11(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.z10(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.z10(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.z10(tmp0_desc, 2, tmp9_cached[2].b5(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.z10(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException.sx(tmp2_index);
        }
      }
    tmp8_input.m10(tmp0_desc);
    return StreamRoot.a8b(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  }
  bw() {
    return this.y8a_1;
  }
  l18() {
    var tmp0_cached = StreamRoot$Companion$getInstance().x8a_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[2].b5()), get_nullable(StringSerializer$getInstance())];
  }
}
class StreamRoot {
  constructor(op, repo, ops, t) {
    StreamRoot$Companion$getInstance();
    op = op === VOID ? null : op;
    repo = repo === VOID ? null : repo;
    ops = ops === VOID ? null : ops;
    t = t === VOID ? null : t;
    StreamRoot$static_init();
    this.b8a_1 = op;
    this.c8a_1 = repo;
    this.d8a_1 = ops;
    this.e8a_1 = t;
  }
  toString() {
    return 'StreamRoot(' + 'op=' + this.b8a_1 + ', ' + 'repo=' + this.c8a_1 + ', ' + 'ops=' + toString_0(this.d8a_1) + ', ' + 't=' + this.e8a_1 + ')';
  }
  hashCode() {
    var result = this.b8a_1 == null ? 0 : this.b8a_1;
    result = imul(result, 31) + (this.c8a_1 == null ? 0 : getStringHashCode(this.c8a_1)) | 0;
    result = imul(result, 31) + (this.d8a_1 == null ? 0 : hashCode(this.d8a_1)) | 0;
    result = imul(result, 31) + (this.e8a_1 == null ? 0 : getStringHashCode(this.e8a_1)) | 0;
    return result;
  }
  equals(other) {
    if (this === other)
      return true;
    if (!(other instanceof StreamRoot))
      return false;
    if (!(this.b8a_1 == other.b8a_1))
      return false;
    if (!(this.c8a_1 == other.c8a_1))
      return false;
    if (!equals(this.d8a_1, other.d8a_1))
      return false;
    if (!(this.e8a_1 == other.e8a_1))
      return false;
    return true;
  }
  static a8b(seen0, op, repo, ops, t, serializationConstructorMarker) {
    StreamRoot$Companion$getInstance();
    StreamRoot$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StreamRoot$$serializer$getInstance().y8a_1);
    }
    var $this = createThis(this);
    if (0 === (seen0 & 1))
      $this.b8a_1 = null;
    else
      $this.b8a_1 = op;
    if (0 === (seen0 & 2))
      $this.c8a_1 = null;
    else
      $this.c8a_1 = repo;
    if (0 === (seen0 & 4))
      $this.d8a_1 = null;
    else
      $this.d8a_1 = ops;
    if (0 === (seen0 & 8))
      $this.e8a_1 = null;
    else
      $this.e8a_1 = t;
    return $this;
  }
}
class ATProtocolStreamImpl {
  constructor(config) {
    this.b8b_1 = new ATProtocolImpl(config);
    this.c8b_1 = new SyncResourceImpl(this.b8b_1, config);
  }
  sync() {
    return this.c8b_1;
  }
}
class SyncResourceImpl {
  constructor(atproto, config) {
    this.d8b_1 = atproto;
    this.e8b_1 = config;
  }
  subscribeRepos(request) {
    var url = 'wss://' + Url(this.e8b_1.firehoseUri).n3u_1 + '/xrpc/' + 'com.atproto.sync.subscribeRepos';
    return new SyncStreamClient(this.d8b_1, url, request.filter);
  }
}
//endregion
var ATProtocolStreamFactory$instance;
function ATProtocolStreamFactory$getInstance() {
  return ATProtocolStreamFactory$instance;
}
function SyncStreamClient$onMessage($this, data) {
  var cbor = Cbor(VOID, SyncStreamClient$SyncStreamClient$onMessage$lambda);
  var hex = toHexString(data);
  // Inline function 'kotlin.text.mapIndexed' call
  // Inline function 'kotlin.text.mapIndexedTo' call
  var destination = ArrayList.m4(charSequenceLength(hex));
  var index = 0;
  var inductionVariable = 0;
  while (inductionVariable < charSequenceLength(hex)) {
    var item = charSequenceGet(hex, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var tmp$ret$2 = to(_unary__edvuaz, new Char(item));
    destination.n4(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList.q4();
  var _iterator__ex2g4s = destination.y3();
  while (_iterator__ex2g4s.z3()) {
    var element = _iterator__ex2g4s.a4();
    if (equals(element.ll_1, new Char(Char$__init__impl__fq95zl(97)))) {
      destination_0.n4(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_1 = ArrayList.m4(collectionSizeOrDefault(destination_0, 10));
  var _iterator__ex2g4s_0 = destination_0.y3();
  while (_iterator__ex2g4s_0.z3()) {
    var item_0 = _iterator__ex2g4s_0.a4();
    var tmp$ret$8 = item_0.kl_1;
    destination_1.n4(tmp$ret$8);
  }
  var indexes = destination_1;
  var _iterator__ex2g4s_1 = indexes.y3();
  $l$loop_1: while (_iterator__ex2g4s_1.z3()) {
    var ind = _iterator__ex2g4s_1.a4();
    try {
      var sub = substring(hex, until(ind, hex.length));
      // Inline function 'kotlinx.serialization.decodeFromHexString' call
      // Inline function 'kotlinx.serialization.serializer' call
      var this_0 = cbor.a11();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_1 = serializer(this_0, createKType(getKClass(StreamRoot), arrayOf([]), false));
      var tmp$ret$10 = isInterface(this_1, KSerializer) ? this_1 : THROW_CCE();
      var item_1 = decodeFromHexString(cbor, tmp$ret$10, sub);
      if (item_1.d8a_1 == null) {
        continue $l$loop_1;
      }
      // Inline function 'kotlin.checkNotNull' call
      var tmp0 = item_1.d8a_1;
      var tmp$ret$13;
      $l$block: {
        // Inline function 'kotlin.checkNotNull' call
        if (tmp0 == null) {
          var message = 'Required value was null.';
          throw IllegalStateException.k1(toString(message));
        } else {
          tmp$ret$13 = tmp0;
          break $l$block;
        }
      }
      var _iterator__ex2g4s_2 = tmp$ret$13.y3();
      $l$loop_0: while (_iterator__ex2g4s_2.z3()) {
        var op = _iterator__ex2g4s_2.a4();
        if (!(op.f8a_1 === 'create')) {
          continue $l$loop_0;
        }
        var path = op.g8a_1;
        var repo = item_1.c8a_1;
        var tmp0_0 = split(ensureNotNull(path), ['/']);
        var tmp$ret$15;
        $l$block_0: {
          // Inline function 'kotlin.collections.dropLastWhile' call
          if (!tmp0_0.w3()) {
            var iterator = tmp0_0.u4(tmp0_0.o4());
            while (iterator.l9()) {
              // Inline function 'kotlin.text.isEmpty' call
              var this_2 = iterator.n9();
              if (!(charSequenceLength(this_2) === 0)) {
                tmp$ret$15 = take(tmp0_0, iterator.m9() + 1 | 0);
                break $l$block_0;
              }
            }
          }
          tmp$ret$15 = emptyList();
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        var this_3 = tmp$ret$15;
        var elements = copyToArray(this_3);
        try {
          var tmp;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!$this.filter.w3()) {
            tmp = !$this.filter.y5(elements[0]);
          } else {
            tmp = false;
          }
          if (tmp) {
            return Unit$instance;
          }
          var response = $this.atproto.repo().d5a(new RepoGetRecordRequest(ensureNotNull(repo), elements[0], elements[1]));
          var tmp0_safe_receiver = $this.h8a_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.l8a(response.data.cid, response.data.uri, response.data.value);
          }
        } catch ($p) {
          if ($p instanceof Exception) {
            var e = $p;
            println('[Record Deleted?] repo: ' + repo + ' path: ' + path);
          } else {
            throw $p;
          }
        }
      }
      return Unit$instance;
    } catch ($p_0) {
      if ($p_0 instanceof Exception) {
        var e_0 = $p_0;
        printStackTrace(e_0);
        continue $l$loop_1;
      } else {
        throw $p_0;
      }
    }
  }
}
function SyncStreamClient$SyncStreamClient$slambda(this$0) {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    SyncStreamClient$onMessage(this$0, it);
    return Unit$instance;
  }), 1);
}
function SyncStreamClient$SyncStreamClient$lambda(this$0) {
  return (it) => {
    this$0.isOpen = true;
    var tmp0_safe_receiver = this$0.i8a_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.m8a();
    }
    return Unit$instance;
  };
}
function SyncStreamClient$SyncStreamClient$lambda_0(this$0) {
  return (it) => {
    this$0.isOpen = false;
    var tmp0_safe_receiver = this$0.j8a_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.n8a();
    }
    return Unit$instance;
  };
}
function SyncStreamClient$SyncStreamClient$onMessage$lambda($this$Cbor) {
  $this$Cbor.n86_1 = true;
  return Unit$instance;
}
var StreamOp$Companion$instance;
var StreamOp$$serializer$instance;
function StreamOp$$serializer$getInstance() {
  if (StreamOp$$serializer$instance === VOID)
    new StreamOp$$serializer();
  return StreamOp$$serializer$instance;
}
var StreamRoot$Companion$instance;
function StreamRoot$Companion$getInstance() {
  StreamRoot$static_init();
  return StreamRoot$Companion$instance;
}
function StreamRoot$Companion$StreamRoot$Companion$$childSerializers$_anonymous__c9y3te() {
  return new ArrayListSerializer(StreamOp$$serializer$getInstance());
}
var StreamRoot$$serializer$instance;
function StreamRoot$$serializer$getInstance() {
  if (StreamRoot$$serializer$instance === VOID)
    new StreamRoot$$serializer();
  return StreamRoot$$serializer$instance;
}
var StreamRoot$static_init_state;
function StreamRoot$static_init() {
  var state = StreamRoot$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(StreamRoot);
  }
  StreamRoot$static_init_state = 0;
  try {
    if (StreamRoot$Companion$instance === VOID)
      new StreamRoot$Companion();
  } catch ($p) {
    var reason = $p;
    StreamRoot$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
//region block: post-declaration
initMetadataForInterface(ATProtocolStream, 'ATProtocolStream');
initMetadataForClass(ATProtocolStreamConfig, 'ATProtocolStreamConfig', ATProtocolStreamConfig);
initMetadataForObject(ATProtocolStreamFactory, 'ATProtocolStreamFactory');
initMetadataForInterface(SyncResource, 'SyncResource');
protoOf(SyncSubscribeReposRequest).toMappedJson = toMappedJson;
protoOf(SyncSubscribeReposRequest).addParam = addParam;
initMetadataForClass(SyncSubscribeReposRequest, 'SyncSubscribeReposRequest', SyncSubscribeReposRequest, VOID, [MapRequest]);
initMetadataForClass(SyncStreamClient, 'SyncStreamClient', VOID, VOID, VOID, [0]);
initMetadataForCompanion(StreamOp$Companion);
protoOf(StreamOp$$serializer).m18 = typeParametersSerializers;
initMetadataForObject(StreamOp$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamOp, 'StreamOp', StreamOp, VOID, VOID, VOID, VOID, {0: StreamOp$$serializer$getInstance});
initMetadataForCompanion(StreamRoot$Companion);
protoOf(StreamRoot$$serializer).m18 = typeParametersSerializers;
initMetadataForObject(StreamRoot$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
initMetadataForClass(StreamRoot, 'StreamRoot', StreamRoot, VOID, VOID, VOID, VOID, {0: StreamRoot$$serializer$getInstance});
initMetadataForClass(ATProtocolStreamImpl, 'ATProtocolStreamImpl', VOID, VOID, [ATProtocolStream]);
initMetadataForClass(SyncResourceImpl, 'SyncResourceImpl', VOID, VOID, [SyncResource]);
//endregion
//region block: init
ATProtocolStreamFactory$instance = new ATProtocolStreamFactory();
StreamOp$Companion$instance = new StreamOp$Companion();
StreamRoot$static_init_state = 1;
//endregion
//region block: exports
ATProtocolStreamFactory.getInstance = ATProtocolStreamFactory$getInstance;
export {
  ATProtocolStreamConfig as ATProtocolStreamConfig,
  ATProtocolStreamFactory as ATProtocolStreamFactory,
  SyncSubscribeReposRequest as SyncSubscribeReposRequest,
  SyncStreamClient as SyncStreamClient,
};
export {
  ATProtocolStreamFactory$instance as ATProtocolStreamFactory$instance23bvvt9i99fv3,
};
//endregion

//# sourceMappingURL=kbsky-stream.mjs.map
