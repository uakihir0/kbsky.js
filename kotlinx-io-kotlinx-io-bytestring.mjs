import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  VOID3gxj6tk5isa35 as VOID,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  toCharArray32huqyw9tt7kx as toCharArray,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  createThis2j2avj17cvnv2 as createThis,
  copyOfRange3alro60z4hhf8 as copyOfRange,
  getKClassFromExpression348iqjl4fnx2f as getKClassFromExpression,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  contentEquals1cdp6c846cfdi as contentEquals,
  contentHashCode25jw6rgkgywwr as contentHashCode,
  IndexOutOfBoundsException1qfr429iumro0 as IndexOutOfBoundsException,
  UByte$__init__impl__jlrdug9zztd2brjj2m as UByte$__init__impl__jlrdug,
  UByte$__get_data__impl__8eji49100nrznmlnqj as UByte$__get_data__impl__8eji49,
  compareTo3ankvs086tmwq as compareTo,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  StringBuildermazzzhj6kkai as StringBuilder,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  Comparable198qfk8pnblz0 as Comparable,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  decodeToString1x4faah2liw2p as decodeToString,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
} from './kotlin-kotlin-stdlib.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class ByteString$Companion {
  constructor() {
    ByteString$Companion$instance = this;
    this.h1z_1 = ByteString.l1z(new Int8Array(0), null);
    this.i1z_1 = toCharArray('0123456789abcdef');
  }
  m1z(byteArray) {
    return ByteString.l1z(byteArray, null);
  }
}
class ByteString {
  constructor(data, dummy) {
    return new.target.l1z(data, dummy);
  }
  static l1z(data, dummy) {
    ByteString$Companion$getInstance();
    ByteString$static_init();
    var $this = createThis(this);
    $this.j1z_1 = data;
    $this.k1z_1 = 0;
    return $this;
  }
  static n1z(data, startIndex, endIndex) {
    ByteString$Companion$getInstance();
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? data.length : endIndex;
    ByteString$static_init();
    return this.l1z(copyOfRange(data, startIndex, endIndex), null);
  }
  o4() {
    return this.j1z_1.length;
  }
  equals(other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof ByteString))
      THROW_CCE();
    if (!(other.j1z_1.length === this.j1z_1.length))
      return false;
    if (!(other.k1z_1 === 0) && !(this.k1z_1 === 0) && !(other.k1z_1 === this.k1z_1))
      return false;
    return contentEquals(this.j1z_1, other.j1z_1);
  }
  hashCode() {
    var hc = this.k1z_1;
    if (hc === 0) {
      hc = contentHashCode(this.j1z_1);
      this.k1z_1 = hc;
    }
    return hc;
  }
  p4(index) {
    if (index < 0 || index >= this.o4())
      throw IndexOutOfBoundsException.f1('index (' + index + ') is out of byte string bounds: [0..' + this.o4() + ')');
    return this.j1z_1[index];
  }
  s1y(startIndex, endIndex) {
    checkIndices(this, startIndex, endIndex);
    var tmp;
    if (startIndex === endIndex) {
      tmp = ByteString$Companion$getInstance().h1z_1;
    } else {
      tmp = ByteString.n1z(this.j1z_1, startIndex, endIndex);
    }
    return tmp;
  }
  o1z(startIndex, endIndex, $super) {
    endIndex = endIndex === VOID ? this.o4() : endIndex;
    return $super === VOID ? this.s1y(startIndex, endIndex) : $super.s1y.call(this, startIndex, endIndex);
  }
  p1z(other) {
    if (other === this)
      return 0;
    var localData = this.j1z_1;
    var otherData = other.j1z_1;
    var inductionVariable = 0;
    var tmp0 = this.o4();
    // Inline function 'kotlin.math.min' call
    var b = other.o4();
    var last = Math.min(tmp0, b);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.toUByte' call
        var this_0 = localData[i];
        var tmp0_0 = UByte$__init__impl__jlrdug(this_0);
        // Inline function 'kotlin.toUByte' call
        var this_1 = otherData[i];
        // Inline function 'kotlin.UByte.compareTo' call
        var other_0 = UByte$__init__impl__jlrdug(this_1);
        // Inline function 'kotlin.UByte.toInt' call
        var tmp = UByte$__get_data__impl__8eji49(tmp0_0) & 255;
        // Inline function 'kotlin.UByte.toInt' call
        var tmp$ret$5 = UByte$__get_data__impl__8eji49(other_0) & 255;
        var cmp = compareTo(tmp, tmp$ret$5);
        if (!(cmp === 0))
          return cmp;
      }
       while (inductionVariable < last);
    return compareTo(this.o4(), other.o4());
  }
  d(other) {
    var tmp = ensureNotNull(other);
    return this.p1z(tmp instanceof ByteString ? tmp : THROW_CCE());
  }
  toString() {
    if (isEmpty(this)) {
      return 'ByteString(size=0)';
    }
    var sizeStr = this.o4().toString();
    var len = (22 + sizeStr.length | 0) + imul(this.o4(), 2) | 0;
    // Inline function 'kotlin.with' call
    var $this$with = StringBuilder.sd(len);
    $this$with.v3('ByteString(size=');
    $this$with.v3(sizeStr);
    $this$with.v3(' hex=');
    var localData = this.j1z_1;
    var inductionVariable = 0;
    var last = this.o4();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = localData[i];
        $this$with.x3(ByteString$Companion$getInstance().i1z_1[(b >>> 4 | 0) & 15]);
        $this$with.x3(ByteString$Companion$getInstance().i1z_1[b & 15]);
      }
       while (inductionVariable < last);
    return $this$with.x3(Char$__init__impl__fq95zl(41)).toString();
  }
  q1z() {
    return this.j1z_1;
  }
}
class UnsafeByteStringOperations {
  r1z(array) {
    return ByteString$Companion$getInstance().m1z(array);
  }
}
//endregion
var ByteString$Companion$instance;
function ByteString$Companion$getInstance() {
  ByteString$static_init();
  return ByteString$Companion$instance;
}
var ByteString$static_init_state;
function ByteString$static_init() {
  var state = ByteString$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(ByteString);
  }
  ByteString$static_init_state = 0;
  try {
    if (ByteString$Companion$instance === VOID)
      new ByteString$Companion();
  } catch ($p) {
    var reason = $p;
    ByteString$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function ByteString_0(bytes) {
  var tmp;
  // Inline function 'kotlin.collections.isEmpty' call
  if (bytes.length === 0) {
    tmp = ByteString$Companion$getInstance().h1z_1;
  } else {
    tmp = ByteString$Companion$getInstance().m1z(bytes);
  }
  return tmp;
}
function decodeToString_0(_this__u8e3s4) {
  return decodeToString(_this__u8e3s4.q1z());
}
function checkIndices(_this__u8e3s4, startIndex, endIndex) {
  if (startIndex < 0 || endIndex > _this__u8e3s4.o4()) {
    throw IndexOutOfBoundsException.f1('startIndex (' + startIndex + ') and endIndex (' + endIndex + ') must be within ByteString bounds [0..' + _this__u8e3s4.o4() + ')');
  }
  if (startIndex > endIndex) {
    throw IllegalArgumentException.t('startIndex (' + startIndex + ') > endIndex (' + endIndex + ')');
  }
}
function isEmpty(_this__u8e3s4) {
  return _this__u8e3s4.o4() === 0;
}
var UnsafeByteStringOperations$instance;
//region block: post-declaration
initMetadataForCompanion(ByteString$Companion);
initMetadataForClass(ByteString, 'ByteString', VOID, VOID, [Comparable]);
initMetadataForObject(UnsafeByteStringOperations, 'UnsafeByteStringOperations');
//endregion
//region block: init
ByteString$static_init_state = 1;
UnsafeByteStringOperations$instance = new UnsafeByteStringOperations();
//endregion
//region block: exports
export {
  UnsafeByteStringOperations$instance as UnsafeByteStringOperations$instance2qzwn5iz9dqfo,
  ByteString_0 as ByteString3c9fk8lsh3lvs,
  ByteString as ByteString10sanmoo66key,
  decodeToString_0 as decodeToString2ede220pr5xir,
};
//endregion

//# sourceMappingURL=kotlinx-io-kotlinx-io-bytestring.mjs.map
