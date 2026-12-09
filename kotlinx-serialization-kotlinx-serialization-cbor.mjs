import {
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  VOID3gxj6tk5isa35 as VOID,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  captureStack1fzi4aczwc4hg as captureStack,
  StringBuildermazzzhj6kkai as StringBuilder,
  charCodeAt1yspne1d8erbm as charCodeAt,
  toString1pkumu07cwy4m as toString,
  ULongArray3nd0d80mdwjj8 as ULongArray,
  to2cs3ny02qtbcb as to,
  equals2au1ep9vhcato as equals,
  primitiveArrayConcatwxgknw08pmlb as primitiveArrayConcat,
  ULongArray$__init__impl__fz0jjx2hx2p2tkf1yk as ULongArray$__init__impl__fz0jjx,
  UByte$__init__impl__jlrdug9zztd2brjj2m as UByte$__init__impl__jlrdug,
  UByte$__get_data__impl__8eji49100nrznmlnqj as UByte$__get_data__impl__8eji49,
  fromInt2ii0rejb1w62w as fromInt,
  convertToByte2t4hntblnhq2k as convertToByte,
  UShort$__init__impl__7pn4oy1e3nphhrejdd8 as UShort$__init__impl__7pn4oy,
  UShort$__get_data__impl__lsr6bz1raj6q6epxg1b as UShort$__get_data__impl__lsr6bz,
  convertToShortn6n5n7ruahkm as convertToShort,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  Char$toInt_impl_972ymf28v1p2u6jau5g as Char$toInt_impl_972ymf,
  convertToInty04h231mmjoh as convertToInt,
  numberToChar93r9buh19yek as numberToChar,
  UInt$__init__impl__unqkj95ip6p2ldulrs as UInt$__init__impl__unqkj9,
  UInt$__get_data__impl__yvdep030ojw38w2y6td as UInt$__get_data__impl__yvdep0,
  decodeToString1x4faah2liw2p as decodeToString,
  ArrayList3it5z8td81qkl as ArrayList,
  ULong$__init__impl__fjierw1vasxel72m2l4 as ULong$__init__impl__fjierw,
  ULong3f9k7s38t3rfp as ULong,
  ULongArray$__get_size__impl__iuihob202zbq0mnq27s as ULongArray$__get_size__impl__iuihob,
  toULongArray1o349t9kws2pb as toULongArray,
  ULongArray$toString_impl_w7u9b9vgil1nk55d0f as ULongArray$toString_impl_w7u9b9,
  asList2qatwfkvahohi as asList,
  add2suhfggl4zvkk as add,
  negate13xrbakfwasjy as negate,
  shiftLeft3tsh2sstjchzn as shiftLeft,
  toShort36kaw0zjdq3ex as toShort,
  get_lastIndex1yw0x4k50k51w as get_lastIndex,
  toHexString22imn3z7nuei9 as toHexString,
  contentToString15oa15xiqsgux as contentToString,
  contentEqualscr5rim4sjoga as contentEquals,
  Triple1vhi3d0dgpnjb as Triple,
  FloatCompanionObject$instanceokgc3apyetrg as FloatCompanionObject$instance,
  floatFromBits1n9d03e2m5i5s as floatFromBits,
  DoubleCompanionObject$instance43opzxl97v4p as DoubleCompanionObject$instance,
  doubleFromBits153kwgwnt8ety as doubleFromBits,
  removeLastOrNull3odnlbetbttd4 as removeLastOrNull,
  arrayCopytctsywo3h7gj as arrayCopy,
  toBits279h5gq970cl4 as toBits,
  Collection1k04j3hzsbod0 as Collection,
  isInterface3d6p8outrmvmk as isInterface,
  firstOrNull1982767dljvdy as firstOrNull,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  UnsupportedOperationException2tkumpmhredt3 as UnsupportedOperationException,
  UInt$Companion$getInstance1crempiiqys0g as UInt$Companion$getInstance,
  ULong$Companion$getInstance11ies3wlxhmd7 as ULong$Companion$getInstance,
  UByte$Companion$getInstanceb1xi7131i8df as UByte$Companion$getInstance,
  UShort$Companion$getInstance1foc7f9q9rk1s as UShort$Companion$getInstance,
  setOf45ia9pnfhe90 as setOf,
  IndexOutOfBoundsException1qfr429iumro0 as IndexOutOfBoundsException,
} from './kotlin-kotlin-stdlib.mjs';
import {
  EmptySerializersModule991ju6pz9b79 as EmptySerializersModule,
  SerializationExceptioneqrdve3ts2n9 as SerializationException,
  AbstractDecoder$static_init2mds4r3c1wxpl as AbstractDecoder$static_init,
  AbstractDecoder35guh02ubh2hm as AbstractDecoder,
  PolymorphicKindla9gurooefwb as PolymorphicKind,
  StructureKind$LIST$getInstance2vniy0f7mmb29 as StructureKind$LIST$getInstance,
  StructureKind$MAP$getInstance3e78m6vf98i66 as StructureKind$MAP$getInstance,
  ByteArraySerializersn06x87bo7h0 as ByteArraySerializer,
  Decoder23nde051s631g as Decoder,
  get_elementNamesl5b6t976dltd as get_elementNames,
  serializer3ikrxnm8b29d6 as serializer,
  serializer2lw83vwvpnyms as serializer_0,
  serializer36584sjyg5661 as serializer_1,
  serializer1q7c5q67ysppr as serializer_2,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class ByteString {}
class Cbor {
  constructor(configuration, serializersModule) {
    Cbor$Default$getInstance();
    Cbor$static_init();
    this.c83_1 = configuration;
    this.d83_1 = serializersModule;
  }
  z10() {
    return this.d83_1;
  }
  fx(deserializer, bytes) {
    var stream = new ByteArrayInput(bytes);
    var reader = new CborReader(this, new CborParser(stream, this.c83_1.l83_1));
    var result = reader.j10(deserializer);
    if (stream.y83() > 0) {
      throw CborDecodingException.e84('Input contains ' + stream.y83() + ' unprocessed bytes left after decoding a value.');
    }
    return result;
  }
}
class Cbor$Default extends Cbor {
  constructor() {
    Cbor$Default$instance = null;
    super(new CborConfiguration(false, false, false, false, false, false, false, false, false, false, false), EmptySerializersModule());
    Cbor$Default$instance = this;
    this.b83_1 = Cbor_0(VOID, Cbor$Default$Cbor$Default$CoseCompliant$lambda);
  }
}
class CborBuilder {
  constructor(cbor) {
    this.n82_1 = cbor.c83_1.e83_1;
    this.o82_1 = cbor.c83_1.f83_1;
    this.p82_1 = cbor.c83_1.g83_1;
    this.q82_1 = cbor.c83_1.h83_1;
    this.r82_1 = cbor.c83_1.i83_1;
    this.s82_1 = cbor.c83_1.j83_1;
    this.t82_1 = cbor.c83_1.k83_1;
    this.u82_1 = cbor.c83_1.l83_1;
    this.v82_1 = cbor.c83_1.m83_1;
    this.w82_1 = cbor.c83_1.n83_1;
    this.x82_1 = cbor.c83_1.o83_1;
    this.y82_1 = cbor.z10();
  }
}
class CborImpl extends Cbor {
  constructor(configuration, serializersModule) {
    CborImpl$static_init();
    super(configuration, serializersModule);
  }
}
class CborArray {}
class CborConfiguration {
  constructor(encodeDefaults, ignoreUnknownKeys, encodeKeyTags, encodeValueTags, encodeObjectTags, verifyKeyTags, verifyValueTags, verifyObjectTags, useDefiniteLengthEncoding, preferCborLabelsOverNames, alwaysUseByteString) {
    this.e83_1 = encodeDefaults;
    this.f83_1 = ignoreUnknownKeys;
    this.g83_1 = encodeKeyTags;
    this.h83_1 = encodeValueTags;
    this.i83_1 = encodeObjectTags;
    this.j83_1 = verifyKeyTags;
    this.k83_1 = verifyValueTags;
    this.l83_1 = verifyObjectTags;
    this.m83_1 = useDefiniteLengthEncoding;
    this.n83_1 = preferCborLabelsOverNames;
    this.o83_1 = alwaysUseByteString;
  }
  toString() {
    return 'CborConfiguration(encodeDefaults=' + this.e83_1 + ', ignoreUnknownKeys=' + this.f83_1 + ', ' + ('encodeKeyTags=' + this.g83_1 + ', encodeValueTags=' + this.h83_1 + ', encodeObjectTags=' + this.i83_1 + ', ') + ('verifyKeyTags=' + this.j83_1 + ', verifyValueTags=' + this.k83_1 + ', verifyObjectTags=' + this.l83_1 + ', ') + ('useDefiniteLengthEncoding=' + this.m83_1 + ', ') + ('preferCborLabelsOverNames=' + this.n83_1 + ', alwaysUseByteString=' + this.o83_1 + ')');
  }
}
class CborLabel {}
class ObjectTags {}
class ValueTags {}
class KeyTags {}
class CborDecodingException extends SerializationException {
  constructor(message) {
    return new.target.e84(message);
  }
  static e84(message) {
    var $this = this.qx(message);
    captureStack($this, $this.d84_1);
    return $this;
  }
}
class CborReader extends AbstractDecoder {
  constructor(cbor, parser) {
    CborReader$static_init();
    super();
    this.p83_1 = cbor;
    this.q83_1 = parser;
    this.r83_1 = -1;
    this.s83_1 = false;
    this.t83_1 = 0;
    this.u83_1 = false;
    this.v83_1 = null;
  }
  l84() {
    return this.p83_1;
  }
  m84(size) {
    if (size >= 0) {
      this.s83_1 = true;
      this.r83_1 = size;
    }
  }
  z10() {
    return this.l84().z10();
  }
  n84(objectTags) {
    return this.m84(this.q83_1.o84(objectTags));
  }
  k10(descriptor) {
    var tmp;
    if (hasArrayTag(descriptor)) {
      tmp = new CborListReader(this.l84(), this.q83_1);
    } else {
      var tmp0_subject = descriptor.ry();
      var tmp_0;
      var tmp_1;
      if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
        tmp_1 = true;
      } else {
        tmp_1 = tmp0_subject instanceof PolymorphicKind;
      }
      if (tmp_1) {
        tmp_0 = new CborListReader(this.l84(), this.q83_1);
      } else {
        if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
          tmp_0 = new CborMapReader(this.l84(), this.q83_1);
        } else {
          tmp_0 = new CborReader(this.l84(), this.q83_1);
        }
      }
      tmp = tmp_0;
    }
    var re = tmp;
    var objectTags = this.l84().c83_1.l83_1 ? getObjectTags(descriptor) : null;
    var tmp1_safe_receiver = this.v83_1;
    var tmp_2;
    var tmp_3 = tmp1_safe_receiver;
    if ((tmp_3 == null ? null : new ULongArray(tmp_3)) == null) {
      tmp_2 = null;
    } else {
      var tmp_4 = tmp1_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_4 == null ? null : new ULongArray(tmp_4)).ov_1;
      var tmp_5;
      var tmp_6 = objectTags;
      if ((tmp_6 == null ? null : new ULongArray(tmp_6)) == null) {
        tmp_5 = it;
      } else {
        // Inline function 'kotlin.ulongArrayOf' call
        tmp_5 = ULongArray$__init__impl__fz0jjx(primitiveArrayConcat([it, objectTags]));
      }
      tmp_2 = tmp_5;
    }
    var tmp2_elvis_lhs = tmp_2;
    var tmp_7;
    var tmp_8 = tmp2_elvis_lhs;
    if ((tmp_8 == null ? null : new ULongArray(tmp_8)) == null) {
      tmp_7 = objectTags;
    } else {
      tmp_7 = tmp2_elvis_lhs;
    }
    re.n84(tmp_7);
    return re;
  }
  l10(descriptor) {
    if (!this.s83_1) {
      this.q83_1.p84();
    }
  }
  b11(descriptor) {
    var tmp;
    if (this.l84().c83_1.f83_1) {
      var knownIndex;
      $l$loop: while (true) {
        if (CborReader$isDone(this))
          return -1;
        var _destruct__k2r9zo = CborReader$decodeElementNameWithTagsLenient(this, descriptor);
        var elemName = _destruct__k2r9zo.ml();
        var tmp_0 = _destruct__k2r9zo.nl();
        var tags = tmp_0 == null ? null : tmp_0.ov_1;
        this.t83_1 = this.t83_1 + 1 | 0;
        var tmp_1;
        if (elemName == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_1 = descriptor.wy(elemName);
        }
        var tmp1_elvis_lhs = tmp_1;
        var index = tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
        if (index === -3) {
          this.q83_1.q84(tags);
        } else {
          CborReader$verifyKeyTags(this, descriptor, index, tags);
          knownIndex = index;
          break $l$loop;
        }
      }
      tmp = knownIndex;
    } else {
      if (CborReader$isDone(this))
        return -1;
      var _destruct__k2r9zo_0 = CborReader$decodeElementNameWithTags(this, descriptor);
      var elemName_0 = _destruct__k2r9zo_0.ml();
      var tmp_2 = _destruct__k2r9zo_0.nl();
      var tags_0 = tmp_2 == null ? null : tmp_2.ov_1;
      this.t83_1 = this.t83_1 + 1 | 0;
      // Inline function 'kotlin.also' call
      var this_0 = getElementIndexOrThrow(descriptor, elemName_0);
      CborReader$verifyKeyTags(this, descriptor, this_0, tags_0);
      tmp = this_0;
    }
    var index_0 = tmp;
    this.u83_1 = isByteString(descriptor, index_0);
    this.v83_1 = this.l84().c83_1.k83_1 ? getValueTags(descriptor, index_0) : null;
    return index_0;
  }
  j10(deserializer) {
    var tmp;
    if ((this.u83_1 || this.l84().c83_1.o83_1) && equals(deserializer.aw(), ByteArraySerializer().aw())) {
      tmp = this.q83_1.r84(this.v83_1);
    } else {
      this.u83_1 = this.u83_1 || isInlineByteString(deserializer.aw());
      tmp = super.j10(deserializer);
    }
    return tmp;
  }
  f10() {
    return this.q83_1.s84(this.v83_1);
  }
  vz() {
    return !this.q83_1.t84();
  }
  d10() {
    return this.q83_1.u84(this.v83_1);
  }
  c10() {
    return this.q83_1.v84(this.v83_1);
  }
  xz() {
    return this.q83_1.w84(this.v83_1);
  }
  yz() {
    var tmp = this.v83_1;
    // Inline function 'kotlin.UByte.toLong' call
    var this_0 = UByte$__init__impl__jlrdug(-1);
    var tmp$ret$0 = fromInt(UByte$__get_data__impl__8eji49(this_0)) & 255n;
    return convertToByte(this.q83_1.x84(tmp, -128n, 127n, tmp$ret$0, 'Byte'));
  }
  zz() {
    var tmp = this.v83_1;
    // Inline function 'kotlin.UShort.toLong' call
    var this_0 = UShort$__init__impl__7pn4oy(-1);
    var tmp$ret$0 = fromInt(UShort$__get_data__impl__lsr6bz(this_0)) & 65535n;
    return convertToShort(this.q83_1.x84(tmp, -32768n, 32767n, tmp$ret$0, 'Short'));
  }
  e10() {
    var tmp = this.v83_1;
    // Inline function 'kotlin.code' call
    var this_0 = Char$__init__impl__fq95zl(0);
    var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
    var tmp_0 = fromInt(tmp$ret$0);
    // Inline function 'kotlin.code' call
    var this_1 = Char$__init__impl__fq95zl(65535);
    var tmp$ret$1 = Char$toInt_impl_972ymf(this_1);
    return numberToChar(convertToInt(this.q83_1.x84(tmp, tmp_0, fromInt(tmp$ret$1), -1n, 'Char')));
  }
  a10() {
    var tmp = this.v83_1;
    // Inline function 'kotlin.UInt.toLong' call
    var this_0 = UInt$__init__impl__unqkj9(-1);
    // Inline function 'kotlin.uintToLong' call
    var value = UInt$__get_data__impl__yvdep0(this_0);
    var tmp$ret$0 = fromInt(value) & 4294967295n;
    return convertToInt(this.q83_1.x84(tmp, -2147483648n, 2147483647n, tmp$ret$0, 'Int'));
  }
  b10() {
    return this.q83_1.y84(this.v83_1);
  }
  wz() {
    return this.q83_1.z84(this.v83_1);
  }
  g10(enumDescriptor) {
    return getElementIndexOrThrow(enumDescriptor, this.q83_1.s84(this.v83_1));
  }
}
class CborParser {
  constructor(input, verifyObjectTags) {
    this.f84_1 = input;
    this.g84_1 = verifyObjectTags;
    this.h84_1 = -1;
    CborParser$readByte(this);
  }
  t84() {
    // Inline function 'kotlin.with' call
    var $this$with = CborParser$peekCurByteOrFail(this);
    return $this$with === 246 || $this$with === 160;
  }
  z84(tags) {
    CborParser$processTags(this, tags);
    if (this.t84()) {
      CborParser$readByte(this);
      return null;
    }
    throw CborDecodingException_0('null value (' + toHexString(246) + ') or empty map (' + toHexString(160) + ')', CborParser$peekCurByteOrFail(this));
  }
  w84(tags) {
    CborParser$processTags(this, tags);
    var byte = CborParser$peekCurByteOrFail(this);
    switch (byte) {
      case 245:
        var tmp = true;
        break;
      case 244:
        tmp = false;
        break;
      default:
        throw CborDecodingException_0('boolean value', byte);
    }
    var ans = tmp;
    CborParser$readByte(this);
    return ans;
  }
  b85(tags) {
    return CborParser$startSized(this, tags, 159, 128, 'array');
  }
  o84(tags) {
    return CborParser$startSized(this, tags, 191, 160, 'map');
  }
  j84() {
    return CborParser$peekCurByteOrFail(this) === 255;
  }
  p84() {
    return CborParser$skipByte(this, 255);
  }
  r84(tags) {
    CborParser$processTags(this, tags);
    var header = CborParser$peekCurByteOrFail(this);
    if (!((header & 224) === 64)) {
      if ((header & 224) === 128) {
        throw CborDecodingException.e84('Expected a start of a byte string, ' + ('but found ' + printByte(header) + ', which corresponds to the start of an array. ') + "Make sure you correctly set 'alwaysUseByteString' setting and/or 'kotlinx.serialization.cbor.ByteString' annotation.");
      }
      throw CborDecodingException_0('start of byte string', header);
    }
    var arr = CborParser$readBytes(this);
    CborParser$readByte(this);
    return arr;
  }
  s84(tags) {
    return CborParser$nextTaggedString(this, tags).kl_1;
  }
  k84(expected, actual) {
    if (!contentEquals(expected, actual)) {
      var tmp;
      var tmp_0 = actual;
      if ((tmp_0 == null ? null : new ULongArray(tmp_0)) == null) {
        tmp = null;
      } else {
        tmp = contentToString(actual);
      }
      throw CborDecodingException.e84('CBOR tags ' + tmp + ' do not match expected tags ' + contentToString(expected));
    }
  }
  i84() {
    var collectedTags = CborParser$processTags(this, null);
    var majorType = CborParser$peekCurByteOrFail(this);
    if ((majorType & 224) === 96) {
      var arr = CborParser$readBytes(this);
      var ans = decodeToString(arr);
      CborParser$readByte(this);
      var tmp = collectedTags;
      return new Triple(ans, null, tmp == null ? null : new ULongArray(tmp));
    } else {
      var res = CborParser$readNumber(this);
      CborParser$readByte(this);
      var tmp_0 = collectedTags;
      return new Triple(null, res, tmp_0 == null ? null : new ULongArray(tmp_0));
    }
  }
  x84(tags, from, to, unsignedUpperBound, type) {
    var number = this.y84(tags);
    if (!(from <= number ? number <= to : false) && !(0n <= number ? number <= unsignedUpperBound : false)) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder.u3();
      this_0.v3('Decoded number ' + number.toString() + ' is not within the range for type ' + type + ' ([' + from.toString() + '..' + to.toString() + '])');
      if (unsignedUpperBound >= 0n) {
        this_0.v3(', nor it is within the range for U' + type + ' ([0..' + unsignedUpperBound.toString() + '])');
      }
      var tmp$ret$0 = this_0.toString();
      throw CborDecodingException.e84(tmp$ret$0);
    }
    return number;
  }
  y84(tags) {
    CborParser$processTags(this, tags);
    var res = CborParser$readNumber(this);
    CborParser$readByte(this);
    return res;
  }
  v84(tags) {
    CborParser$processTags(this, tags);
    var headerByte = CborParser$peekCurByteOrFail(this);
    switch (headerByte) {
      case 250:
        // Inline function 'kotlin.fromBits' call

        var bits = CborParser$readInt(this);
        var tmp = floatFromBits(bits);
        break;
      case 249:
        tmp = floatFromHalfBits(CborParser$readShort(this));
        break;
      default:
        throw CborDecodingException_0('float header', headerByte);
    }
    var res = tmp;
    CborParser$readByte(this);
    return res;
  }
  u84(tags) {
    CborParser$processTags(this, tags);
    var headerByte = CborParser$peekCurByteOrFail(this);
    switch (headerByte) {
      case 251:
        // Inline function 'kotlin.fromBits' call

        var bits = CborParser$readLong(this);
        var tmp = doubleFromBits(bits);
        break;
      case 250:
        // Inline function 'kotlin.fromBits' call

        var bits_0 = CborParser$readInt(this);
        tmp = floatFromBits(bits_0);
        break;
      case 249:
        tmp = floatFromHalfBits(CborParser$readShort(this));
        break;
      default:
        throw CborDecodingException_0('double header', headerByte);
    }
    var res = tmp;
    CborParser$readByte(this);
    return res;
  }
  q84(tags) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var lengthStack = ArrayList.q4();
    CborParser$processTags(this, tags);
    $l$1: do {
      $l$0: do {
        if (CborParser$isIndefinite(this)) {
          lengthStack.n4(-1);
        } else if (this.j84()) {
          if (!(removeLastOrNull(lengthStack) === -1))
            throw CborDecodingException_0('next data item', CborParser$peekCurByteOrFail(this));
          CborParser$prune(this, lengthStack);
        } else {
          var header = CborParser$peekCurByteOrFail(this) & 224;
          var length = CborParser$elementLength(this);
          switch (header) {
            case 192:
              $l$block: {
                // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
                var additionalInfo = CborParser$peekCurByteOrFail(this) & 31;
                if (additionalInfo <= 23) {
                  fromInt(additionalInfo);
                  break $l$block;
                }
                switch (additionalInfo) {
                  case 24:
                    var tmp = 1;
                    break;
                  case 25:
                    tmp = 2;
                    break;
                  case 26:
                    tmp = 4;
                    break;
                  case 27:
                    tmp = 8;
                    break;
                  default:
                    throw CborDecodingException.e84('Unexpected value encoding when reading ' + 'tag' + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail(this)) + ')'));
                }
                var bytesToRead = tmp;
                CborParser$readExact(this, this.f84_1, bytesToRead);
              }

              break;
            case 128:
            case 160:
              if (length > 0)
                lengthStack.n4(length);
              else {
                CborParser$prune(this, lengthStack);
              }

              break;
            default:
              this.f84_1.c85(length);
              CborParser$prune(this, lengthStack);
              break;
          }
        }
        CborParser$readByte(this);
      }
       while (false);
      // Inline function 'kotlin.collections.isNotEmpty' call
      var tmp$ret$3 = !lengthStack.w3();
    }
     while (tmp$ret$3);
  }
}
class CborListReader extends CborReader {
  constructor(cbor, decoder) {
    CborListReader$static_init();
    super(cbor, decoder);
    this.k85_1 = 0;
  }
  n84(objectTags) {
    var tmp0_safe_receiver = this.v83_1;
    var tmp;
    var tmp_0 = tmp0_safe_receiver;
    if ((tmp_0 == null ? null : new ULongArray(tmp_0)) == null) {
      tmp = null;
    } else {
      var tmp_1 = tmp0_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_1 == null ? null : new ULongArray(tmp_1)).ov_1;
      var tmp_2;
      var tmp_3 = objectTags;
      if ((tmp_3 == null ? null : new ULongArray(tmp_3)) == null) {
        tmp_2 = it;
      } else {
        // Inline function 'kotlin.ulongArrayOf' call
        tmp_2 = ULongArray$__init__impl__fz0jjx(primitiveArrayConcat([it, objectTags]));
      }
      tmp = tmp_2;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_4;
    var tmp_5 = tmp1_elvis_lhs;
    if ((tmp_5 == null ? null : new ULongArray(tmp_5)) == null) {
      tmp_4 = objectTags;
    } else {
      tmp_4 = tmp1_elvis_lhs;
    }
    return this.m84(this.q83_1.b85(tmp_4));
  }
  c11(descriptor) {
    return this.r83_1;
  }
  b11(descriptor) {
    var tmp;
    if (!this.s83_1 && this.q83_1.j84() || (this.s83_1 && this.k85_1 >= this.r83_1)) {
      tmp = -1;
    } else {
      var _unary__edvuaz = this.k85_1;
      this.k85_1 = _unary__edvuaz + 1 | 0;
      // Inline function 'kotlin.also' call
      this.u83_1 = isByteString(descriptor, _unary__edvuaz);
      tmp = _unary__edvuaz;
    }
    return tmp;
  }
}
class CborMapReader extends CborListReader {
  constructor(cbor, decoder) {
    CborMapReader$static_init();
    super(cbor, decoder);
  }
  n84(objectTags) {
    var tmp0_safe_receiver = this.v83_1;
    var tmp;
    var tmp_0 = tmp0_safe_receiver;
    if ((tmp_0 == null ? null : new ULongArray(tmp_0)) == null) {
      tmp = null;
    } else {
      var tmp_1 = tmp0_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_1 == null ? null : new ULongArray(tmp_1)).ov_1;
      var tmp_2;
      var tmp_3 = objectTags;
      if ((tmp_3 == null ? null : new ULongArray(tmp_3)) == null) {
        tmp_2 = it;
      } else {
        // Inline function 'kotlin.ulongArrayOf' call
        tmp_2 = ULongArray$__init__impl__fz0jjx(primitiveArrayConcat([it, objectTags]));
      }
      tmp = tmp_2;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_4;
    var tmp_5 = tmp1_elvis_lhs;
    if ((tmp_5 == null ? null : new ULongArray(tmp_5)) == null) {
      tmp_4 = objectTags;
    } else {
      tmp_4 = tmp1_elvis_lhs;
    }
    return this.m84(imul(this.q83_1.o84(tmp_4), 2));
  }
  c11(descriptor) {
    return this.s83_1 ? this.r83_1 / 2 | 0 : -1;
  }
}
class ByteArrayInput {
  constructor(array) {
    this.w83_1 = array;
    this.x83_1 = 0;
  }
  y83() {
    return this.w83_1.length - this.x83_1 | 0;
  }
  q1s() {
    var tmp;
    if (this.x83_1 < this.w83_1.length) {
      var tmp_0 = this.w83_1;
      var _unary__edvuaz = this.x83_1;
      this.x83_1 = _unary__edvuaz + 1 | 0;
      tmp = tmp_0[_unary__edvuaz] & 255;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  a85(b, offset, length) {
    if (offset < 0 || offset > b.length || length < 0 || length > (b.length - offset | 0)) {
      throw IndexOutOfBoundsException.e1();
    }
    if (this.x83_1 >= this.w83_1.length) {
      return -1;
    }
    if (length === 0) {
      return 0;
    }
    var copied = (this.w83_1.length - this.x83_1 | 0) < length ? this.w83_1.length - this.x83_1 | 0 : length;
    var tmp0 = this.w83_1;
    var tmp6 = this.x83_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.x83_1 + copied | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0, b, offset, tmp6, endIndex);
    this.x83_1 = this.x83_1 + copied | 0;
    return copied;
  }
  c85(length) {
    this.x83_1 = this.x83_1 + length | 0;
  }
}
//endregion
var Cbor$Default$instance;
function Cbor$Default$getInstance() {
  Cbor$static_init();
  return Cbor$Default$instance;
}
function Cbor$Default$Cbor$Default$CoseCompliant$lambda($this$Cbor) {
  $this$Cbor.n82_1 = false;
  $this$Cbor.o82_1 = false;
  $this$Cbor.p82_1 = true;
  $this$Cbor.q82_1 = true;
  $this$Cbor.r82_1 = true;
  $this$Cbor.s82_1 = true;
  $this$Cbor.t82_1 = true;
  $this$Cbor.u82_1 = true;
  $this$Cbor.v82_1 = true;
  $this$Cbor.w82_1 = true;
  $this$Cbor.x82_1 = false;
  $this$Cbor.y82_1 = EmptySerializersModule();
  return Unit$instance;
}
var Cbor$static_init_state;
function Cbor$static_init() {
  var state = Cbor$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(Cbor);
  }
  Cbor$static_init_state = 0;
  try {
    if (Cbor$Default$instance === VOID)
      new Cbor$Default();
  } catch ($p) {
    var reason = $p;
    Cbor$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function Cbor_0(from, builderAction) {
  from = from === VOID ? Cbor$Default$getInstance() : from;
  var builder = new CborBuilder(from);
  builderAction(builder);
  return new CborImpl(new CborConfiguration(builder.n82_1, builder.o82_1, builder.p82_1, builder.q82_1, builder.r82_1, builder.s82_1, builder.t82_1, builder.u82_1, builder.v82_1, builder.w82_1, builder.x82_1), builder.y82_1);
}
var CborImpl$static_init_state;
function CborImpl$static_init() {
  var state = CborImpl$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(CborImpl);
  }
  CborImpl$static_init_state = 0;
  try {
    Cbor$static_init();
  } catch ($p) {
    var reason = $p;
    CborImpl$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function CborDecodingException_0(expected, foundByte) {
  return CborDecodingException.e84('Expected ' + expected + ', but found ' + printByte(foundByte) + ' (' + get_majorTypeName(foundByte) + ')');
}
function printByte(b) {
  var hexCode = '0123456789ABCDEF';
  // Inline function 'kotlin.text.buildString' call
  // Inline function 'kotlin.apply' call
  var this_0 = StringBuilder.u3();
  this_0.x3(charCodeAt(hexCode, b >> 4 & 15));
  this_0.x3(charCodeAt(hexCode, b & 15));
  return this_0.toString();
}
function get_normalizeBaseBits() {
  _init_properties_Decoder_kt__j583ji();
  return normalizeBaseBits;
}
var normalizeBaseBits;
var CborReader$static_init_state;
function CborReader$static_init() {
  var state = CborReader$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(CborReader);
  }
  CborReader$static_init_state = 0;
  try {
    AbstractDecoder$static_init();
  } catch ($p) {
    var reason = $p;
    CborReader$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function CborReader$decodeElementNameWithTags($this, descriptor) {
  var _destruct__k2r9zo = $this.q83_1.i84();
  var elemName = _destruct__k2r9zo.ml();
  var cborLabel = _destruct__k2r9zo.nl();
  var tmp = _destruct__k2r9zo.eu();
  var tags = tmp == null ? null : tmp.ov_1;
  if (elemName == null && !(cborLabel == null)) {
    var tmp0_elvis_lhs = getElementNameForCborLabel(descriptor, cborLabel);
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      throw CborDecodingException.e84('CborLabel unknown: ' + cborLabel.toString() + ' for ' + toString(descriptor));
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    elemName = tmp_0;
  }
  if (elemName == null) {
    throw CborDecodingException.e84('Expected (tagged) string or number, got nothing for ' + toString(descriptor));
  }
  var tmp_1 = elemName;
  var tmp_2 = tags;
  return to(tmp_1, tmp_2 == null ? null : new ULongArray(tmp_2));
}
function CborReader$decodeElementNameWithTagsLenient($this, descriptor) {
  var _destruct__k2r9zo = $this.q83_1.i84();
  var elemName = _destruct__k2r9zo.ml();
  var cborLabel = _destruct__k2r9zo.nl();
  var tmp = _destruct__k2r9zo.eu();
  var tags = tmp == null ? null : tmp.ov_1;
  if (elemName == null && !(cborLabel == null)) {
    elemName = getElementNameForCborLabel(descriptor, cborLabel);
  }
  var tmp_0 = elemName;
  var tmp_1 = tags;
  return to(tmp_0, tmp_1 == null ? null : new ULongArray(tmp_1));
}
function CborReader$isDone($this) {
  return !$this.s83_1 && $this.q83_1.j84() || ($this.s83_1 && $this.t83_1 >= $this.r83_1);
}
function CborReader$verifyKeyTags($this, descriptor, index, tags) {
  if ($this.l84().c83_1.j83_1) {
    var tmp0_safe_receiver = getKeyTags(descriptor, index);
    var tmp = tmp0_safe_receiver;
    if ((tmp == null ? null : new ULongArray(tmp)) == null)
      null;
    else {
      var tmp_0 = tmp0_safe_receiver;
      // Inline function 'kotlin.let' call
      var keyTags = (tmp_0 == null ? null : new ULongArray(tmp_0)).ov_1;
      $this.q83_1.k84(keyTags, tags);
    }
  }
}
function CborParser$peekCurByteOrFail($this) {
  if ($this.h84_1 === -1)
    throw CborDecodingException.e84('Unexpected end of encoded CBOR document');
  return $this.h84_1;
}
function CborParser$readByte($this) {
  $this.h84_1 = $this.f84_1.q1s();
  return $this.h84_1;
}
function CborParser$skipByte($this, expected) {
  var byte = CborParser$peekCurByteOrFail($this);
  if (!(byte === expected))
    throw CborDecodingException_0('byte ' + printByte(expected), byte);
  CborParser$readByte($this);
}
function CborParser$startSized($this, tags, unboundedHeader, boundedHeaderMask, collectionType) {
  CborParser$processTags($this, tags);
  var header = CborParser$peekCurByteOrFail($this);
  if (header === unboundedHeader) {
    CborParser$skipByte($this, unboundedHeader);
    return -1;
  }
  if (!((header & 224) === boundedHeaderMask)) {
    if (boundedHeaderMask === 128 && (header & 224) === 64) {
      throw CborDecodingException.e84('Expected a start of array, ' + ('but found ' + printByte(header) + ', which corresponds to the start of a byte string. ') + "Make sure you correctly set 'alwaysUseByteString' setting and/or 'kotlinx.serialization.cbor.ByteString' annotation.");
    }
    throw CborDecodingException_0('start of ' + collectionType, header);
  }
  var majorType = header & 224;
  var sizeLimit = majorType === 160 ? 1073741823 : 2147483647;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
    var additionalInfo = CborParser$peekCurByteOrFail($this) & 31;
    if (additionalInfo <= 23) {
      tmp$ret$0 = fromInt(additionalInfo);
      break $l$block;
    }
    switch (additionalInfo) {
      case 24:
        var tmp = 1;
        break;
      case 25:
        tmp = 2;
        break;
      case 26:
        tmp = 4;
        break;
      case 27:
        tmp = 8;
        break;
      default:
        var tmp$ret$1 = collectionType + ' length';
        throw CborDecodingException.e84('Unexpected value encoding when reading ' + tmp$ret$1 + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
    }
    var bytesToRead = tmp;
    tmp$ret$0 = CborParser$readExact($this, $this.f84_1, bytesToRead);
  }
  var size = CborParser$asSizedElementLength($this, tmp$ret$0, majorType, sizeLimit);
  CborParser$readByte($this);
  return size;
}
function CborParser$nextTaggedString($this, tags) {
  var collectedTags = CborParser$processTags($this, tags);
  var headerByte = CborParser$peekCurByteOrFail($this);
  if (!((headerByte & 224) === 96))
    throw CborDecodingException_0('start of string', headerByte);
  var arr = CborParser$readBytes($this);
  var ans = decodeToString(arr);
  CborParser$readByte($this);
  var tmp = collectedTags;
  return to(ans, tmp == null ? null : new ULongArray(tmp));
}
function CborParser$readBytes($this) {
  var headerByte = CborParser$peekCurByteOrFail($this);
  var tmp;
  if ((headerByte & 31) === 31) {
    var majorType = headerByte & 224;
    CborParser$readByte($this);
    tmp = CborParser$readIndefiniteLengthStringChunks($this, majorType);
  } else {
    var majorType_0 = headerByte & 224;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
      var additionalInfo = CborParser$peekCurByteOrFail($this) & 31;
      if (additionalInfo <= 23) {
        tmp$ret$0 = fromInt(additionalInfo);
        break $l$block;
      }
      switch (additionalInfo) {
        case 24:
          var tmp_0 = 1;
          break;
        case 25:
          tmp_0 = 2;
          break;
        case 26:
          tmp_0 = 4;
          break;
        case 27:
          tmp_0 = 8;
          break;
        default:
          throw CborDecodingException.e84('Unexpected value encoding when reading ' + 'length' + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
      }
      var bytesToRead = tmp_0;
      tmp$ret$0 = CborParser$readExact($this, $this.f84_1, bytesToRead);
    }
    var strLen = CborParser$asSizedElementLength($this, tmp$ret$0, majorType_0);
    tmp = CborParser$readExactNBytes($this, $this.f84_1, strLen);
  }
  return tmp;
}
function CborParser$processTags($this, tags) {
  var index = 0;
  // Inline function 'kotlin.collections.mutableListOf' call
  var collectedTags = ArrayList.q4();
  while ((CborParser$peekCurByteOrFail($this) & 224) === 192) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
      var additionalInfo = CborParser$peekCurByteOrFail($this) & 31;
      if (additionalInfo <= 23) {
        tmp$ret$1 = fromInt(additionalInfo);
        break $l$block;
      }
      switch (additionalInfo) {
        case 24:
          var tmp = 1;
          break;
        case 25:
          tmp = 2;
          break;
        case 26:
          tmp = 4;
          break;
        case 27:
          tmp = 8;
          break;
        default:
          throw CborDecodingException.e84('Unexpected value encoding when reading ' + 'tag' + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
      }
      var bytesToRead = tmp;
      tmp$ret$1 = CborParser$readExact($this, $this.f84_1, bytesToRead);
    }
    // Inline function 'kotlin.toULong' call
    var this_0 = tmp$ret$1;
    var readTag = ULong$__init__impl__fjierw(this_0);
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new ULong(readTag);
    collectedTags.n4(element);
    if ($this.g84_1) {
      var tmp_0 = tags;
      if ((tmp_0 == null ? null : new ULongArray(tmp_0)) == null)
        null;
      else {
        var tmp_1 = tags;
        // Inline function 'kotlin.let' call
        var it = (tmp_1 == null ? null : new ULongArray(tmp_1)).ov_1;
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        if (_unary__edvuaz >= ULongArray$__get_size__impl__iuihob(it))
          throw CborDecodingException.e84('More tags found than the ' + ULongArray$__get_size__impl__iuihob(it) + ' tags specified');
      }
    }
    CborParser$readByte($this);
  }
  var tmp_2 = collectedTags.w3() ? null : toULongArray(collectedTags);
  // Inline function 'kotlin.also' call
  var this_1 = tmp_2 == null ? null : new ULongArray(tmp_2);
  var tmp_3 = this_1;
  var collected = tmp_3 == null ? null : tmp_3.ov_1;
  var tmp_4 = tags;
  if ((tmp_4 == null ? null : new ULongArray(tmp_4)) == null)
    null;
  else {
    var tmp_5 = tags;
    // Inline function 'kotlin.let' call
    var it_0 = (tmp_5 == null ? null : new ULongArray(tmp_5)).ov_1;
    if ($this.g84_1) {
      $this.k84(it_0, collected);
    } else {
      if (collectedTags.o4() < ULongArray$__get_size__impl__iuihob(it_0) || !equals(collectedTags.e6(0, ULongArray$__get_size__impl__iuihob(it_0)), asList(it_0)))
        throw CborDecodingException.e84('CBOR tags ' + toString(collectedTags) + ' do not start with specified tags ' + ULongArray$toString_impl_w7u9b9(it_0));
    }
  }
  var tmp_6 = this_1;
  return tmp_6 == null ? null : tmp_6.ov_1;
}
function CborParser$readNumber($this) {
  var headerByte = CborParser$peekCurByteOrFail($this);
  var majorType = headerByte & 224;
  if (!(majorType === 32) && !(majorType === 0)) {
    throw CborDecodingException_0('an unsigned or negative integer', headerByte);
  }
  var negative = majorType === 32;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
    var additionalInfo = CborParser$peekCurByteOrFail($this) & 31;
    if (additionalInfo <= 23) {
      tmp$ret$0 = fromInt(additionalInfo);
      break $l$block;
    }
    switch (additionalInfo) {
      case 24:
        var tmp = 1;
        break;
      case 25:
        tmp = 2;
        break;
      case 26:
        tmp = 4;
        break;
      case 27:
        tmp = 8;
        break;
      default:
        var tmp$ret$1 = get_majorTypeName(majorType);
        throw CborDecodingException.e84('Unexpected value encoding when reading ' + tmp$ret$1 + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
    }
    var bytesToRead = tmp;
    tmp$ret$0 = CborParser$readExact($this, $this.f84_1, bytesToRead);
  }
  var unsignedValue = tmp$ret$0;
  var tmp_0;
  if (negative) {
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$2 = add(unsignedValue, fromInt(1));
    tmp_0 = negate(tmp$ret$2);
  } else {
    tmp_0 = unsignedValue;
  }
  return tmp_0;
}
function CborParser$readExact($this, $receiver, bytes) {
  var arr = CborParser$readExactNBytes($this, $receiver, bytes);
  var result = 0n;
  var inductionVariable = 0;
  if (inductionVariable < bytes)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      result = shiftLeft(result, 8) | fromInt(arr[i] & 255);
    }
     while (inductionVariable < bytes);
  return result;
}
function CborParser$ensureEnoughBytes($this, $receiver, bytesCount) {
  if (bytesCount > $receiver.y83()) {
    throw CborDecodingException.e84('Unexpected EOF, available ' + $receiver.y83() + ' bytes, requested: ' + bytesCount);
  }
}
function CborParser$readExactNBytes($this, $receiver, bytesCount) {
  CborParser$ensureEnoughBytes($this, $receiver, bytesCount);
  var array = new Int8Array(bytesCount);
  $receiver.a85(array, 0, bytesCount);
  return array;
}
function CborParser$readLong($this) {
  CborParser$ensureEnoughBytes($this, $this.f84_1, 8);
  var result = 0n;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 8)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var byte = $this.f84_1.q1s();
      result = shiftLeft(result, 8) | fromInt(byte);
    }
     while (inductionVariable < 8);
  return result;
}
function CborParser$readShort($this) {
  CborParser$ensureEnoughBytes($this, $this.f84_1, 2);
  var highByte = $this.f84_1.q1s();
  var lowByte = $this.f84_1.q1s();
  return toShort(highByte << 8 | lowByte);
}
function CborParser$readInt($this) {
  CborParser$ensureEnoughBytes($this, $this.f84_1, 4);
  var result = 0;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 4)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var byte = $this.f84_1.q1s();
      result = result << 8 | byte;
    }
     while (inductionVariable < 4);
  return result;
}
function CborParser$prune($this, lengthStack) {
  var inductionVariable = get_lastIndex(lengthStack);
  if (0 <= inductionVariable)
    $l$loop_0: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + -1 | 0;
      switch (lengthStack.p4(i)) {
        case -1:
          break $l$loop_0;
        case 1:
          lengthStack.s6(i);
          break;
        default:
          lengthStack.q6(i, lengthStack.p4(i) - 1 | 0);
          break $l$loop_0;
      }
    }
     while (0 <= inductionVariable);
}
function CborParser$isIndefinite($this) {
  var curByte = CborParser$peekCurByteOrFail($this);
  var majorType = curByte & 224;
  var value = curByte & 31;
  return value === 31 && (majorType === 128 || majorType === 160 || majorType === 64 || majorType === 96);
}
function CborParser$elementLength($this) {
  var curByte = CborParser$peekCurByteOrFail($this);
  var majorType = curByte & 224;
  var additionalInformation = curByte & 31;
  switch (majorType) {
    case 64:
    case 96:
    case 128:
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
        var additionalInfo = CborParser$peekCurByteOrFail($this) & 31;
        if (additionalInfo <= 23) {
          tmp$ret$0 = fromInt(additionalInfo);
          break $l$block;
        }
        switch (additionalInfo) {
          case 24:
            var tmp = 1;
            break;
          case 25:
            tmp = 2;
            break;
          case 26:
            tmp = 4;
            break;
          case 27:
            tmp = 8;
            break;
          default:
            var tmp$ret$1 = get_majorTypeName(majorType) + ' length';
            throw CborDecodingException.e84('Unexpected value encoding when reading ' + tmp$ret$1 + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
        }
        var bytesToRead = tmp;
        tmp$ret$0 = CborParser$readExact($this, $this.f84_1, bytesToRead);
      }

      var tmp_0 = CborParser$asSizedElementLength($this, tmp$ret$0, majorType);
      break;
    case 160:
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
        var additionalInfo_0 = CborParser$peekCurByteOrFail($this) & 31;
        if (additionalInfo_0 <= 23) {
          tmp$ret$2 = fromInt(additionalInfo_0);
          break $l$block_0;
        }
        switch (additionalInfo_0) {
          case 24:
            var tmp_1 = 1;
            break;
          case 25:
            tmp_1 = 2;
            break;
          case 26:
            tmp_1 = 4;
            break;
          case 27:
            tmp_1 = 8;
            break;
          default:
            var tmp$ret$3 = 'map length';
            throw CborDecodingException.e84('Unexpected value encoding when reading ' + tmp$ret$3 + '. ' + ('Expected addition info value < 28, got ' + additionalInfo_0 + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
        }
        var bytesToRead_0 = tmp_1;
        tmp$ret$2 = CborParser$readExact($this, $this.f84_1, bytesToRead_0);
      }

      tmp_0 = imul(CborParser$asSizedElementLength($this, tmp$ret$2, majorType, 1073741823), 2);
      break;
    default:
      switch (additionalInformation) {
        case 24:
          tmp_0 = 1;
          break;
        case 25:
          tmp_0 = 2;
          break;
        case 26:
          tmp_0 = 4;
          break;
        case 27:
          tmp_0 = 8;
          break;
        default:
          tmp_0 = 0;
          break;
      }

      break;
  }
  return tmp_0;
}
function CborParser$readIndefiniteLengthStringChunks($this, majorType) {
  // Inline function 'kotlin.collections.mutableListOf' call
  var byteStrings = ArrayList.q4();
  do {
    var header = CborParser$peekCurByteOrFail($this);
    if (!((header & 224) === majorType)) {
      throw CborDecodingException_0('a header of a chunk with a major type bits matching ' + majorType, header);
    }
    if ((header & 31) === 31) {
      throw CborDecodingException_0('a fixed-length chunk', header);
    }
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlinx.serialization.cbor.internal.CborParser.readUnsignedIntegerIgnoringMajorType' call
      var additionalInfo = CborParser$peekCurByteOrFail($this) & 31;
      if (additionalInfo <= 23) {
        tmp$ret$1 = fromInt(additionalInfo);
        break $l$block;
      }
      switch (additionalInfo) {
        case 24:
          var tmp = 1;
          break;
        case 25:
          tmp = 2;
          break;
        case 26:
          tmp = 4;
          break;
        case 27:
          tmp = 8;
          break;
        default:
          var tmp$ret$2 = 'length of a fixed-length chunk';
          throw CborDecodingException.e84('Unexpected value encoding when reading ' + tmp$ret$2 + '. ' + ('Expected addition info value < 28, got ' + additionalInfo + ' ') + ('(decoded from ' + printByte(CborParser$peekCurByteOrFail($this)) + ')'));
      }
      var bytesToRead = tmp;
      tmp$ret$1 = CborParser$readExact($this, $this.f84_1, bytesToRead);
    }
    var length = CborParser$asSizedElementLength($this, tmp$ret$1, majorType);
    byteStrings.n4(CborParser$readExactNBytes($this, $this.f84_1, length));
    CborParser$readByte($this);
  }
   while (!$this.j84());
  return flatten(byteStrings);
}
function CborParser$asSizedElementLength($this, $receiver, majorType, sizeLimit) {
  sizeLimit = sizeLimit === VOID ? 2147483647 : sizeLimit;
  if (0n <= $receiver ? $receiver <= fromInt(sizeLimit) : false)
    return convertToInt($receiver);
  var typeName = get_majorTypeName(majorType);
  if ($receiver < 0n) {
    throw CborDecodingException.e84('negative length value was decoded for ' + typeName + ': ' + $receiver.toString());
  }
  throw CborDecodingException.e84('length for ' + typeName + ' is too large: ' + $receiver.toString());
}
var CborListReader$static_init_state;
function CborListReader$static_init() {
  var state = CborListReader$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(CborListReader);
  }
  CborListReader$static_init_state = 0;
  try {
    CborReader$static_init();
  } catch ($p) {
    var reason = $p;
    CborListReader$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var CborMapReader$static_init_state;
function CborMapReader$static_init() {
  var state = CborMapReader$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(CborMapReader);
  }
  CborMapReader$static_init_state = 0;
  try {
    CborListReader$static_init();
  } catch ($p) {
    var reason = $p;
    CborMapReader$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function getElementIndexOrThrow(_this__u8e3s4, name) {
  _init_properties_Decoder_kt__j583ji();
  var index = _this__u8e3s4.wy(name);
  if (index === -3)
    throw SerializationException.qx(_this__u8e3s4.bx() + " does not contain element with name '" + name + '.' + " You can enable 'CborBuilder.ignoreUnknownKeys' property to ignore unknown keys");
  return index;
}
function getElementNameForCborLabel(_this__u8e3s4, label) {
  _init_properties_Decoder_kt__j583ji();
  var tmp0 = get_elementNames(_this__u8e3s4);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      if (getCborLabel(_this__u8e3s4, _this__u8e3s4.wy(element)) === label) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function floatFromHalfBits(bits) {
  _init_properties_Decoder_kt__j583ji();
  var intBits = bits;
  var negative = !((intBits & 32768) === 0);
  var halfExp = intBits >> 10 & 31;
  var halfMant = intBits & 1023;
  var exp;
  var mant;
  switch (halfExp) {
    case 31:
      exp = 255;
      mant = halfMant;
      break;
    case 0:
      if (halfMant === 0) {
        mant = 0;
        exp = 0;
      } else {
        // Inline function 'kotlin.fromBits' call
        var bits_0 = get_normalizeBaseBits() + halfMant | 0;
        var res = floatFromBits(bits_0);
        res = res - 0.5;
        return negative ? -res : res;
      }

      break;
    default:
      exp = halfExp + 112 | 0;
      mant = halfMant;
      break;
  }
  // Inline function 'kotlin.fromBits' call
  var bits_1 = exp << 23 | mant << 13;
  var res_0 = floatFromBits(bits_1);
  return negative ? -res_0 : res_0;
}
function flatten(_this__u8e3s4) {
  _init_properties_Decoder_kt__j583ji();
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = _this__u8e3s4.y3();
  while (_iterator__ex2g4s.z3()) {
    var element = _iterator__ex2g4s.a4();
    sum = sum + element.length | 0;
  }
  var tmp$ret$0 = sum;
  var output = new Int8Array(tmp$ret$0);
  var position = 0;
  var _iterator__ex2g4s_0 = _this__u8e3s4.y3();
  while (_iterator__ex2g4s_0.z3()) {
    var chunk = _iterator__ex2g4s_0.a4();
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = position;
    var endIndex = chunk.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(chunk, output, destinationOffset, 0, endIndex);
    position = position + chunk.length | 0;
  }
  return output;
}
var properties_initialized_Decoder_kt_z73zkc;
function _init_properties_Decoder_kt__j583ji() {
  var state = properties_initialized_Decoder_kt_z73zkc;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_Decoder_kt_z73zkc = 0;
  try {
    normalizeBaseBits = toBits(0.5);
  } catch ($p) {
    var reason = $p;
    properties_initialized_Decoder_kt_z73zkc = 2;
    staticInitializationFailure(reason);
  }
}
var unsignedNumberDescriptors;
function hasArrayTag(_this__u8e3s4) {
  _init_properties_Encoding_kt__jty2h9();
  var tmp0 = _this__u8e3s4.uy();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.w3();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      if (element instanceof CborArray) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
}
function getObjectTags(_this__u8e3s4) {
  _init_properties_Encoding_kt__jty2h9();
  // Inline function 'kotlin.collections.filterIsInstance' call
  var tmp0 = _this__u8e3s4.uy();
  // Inline function 'kotlin.collections.filterIsInstanceTo' call
  var destination = ArrayList.q4();
  var _iterator__ex2g4s = tmp0.y3();
  while (_iterator__ex2g4s.z3()) {
    var element = _iterator__ex2g4s.a4();
    if (element instanceof ObjectTags) {
      destination.n4(element);
    }
  }
  var tmp0_safe_receiver = firstOrNull(destination);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t85_1;
}
function isByteString(_this__u8e3s4, index) {
  _init_properties_Encoding_kt__jty2h9();
  // Inline function 'kotlin.collections.find' call
  var tmp0 = _this__u8e3s4.xy(index);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      if (element instanceof ByteString) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return !(tmp$ret$1 == null);
}
function getValueTags(_this__u8e3s4, index) {
  _init_properties_Encoding_kt__jty2h9();
  // Inline function 'kotlinx.serialization.cbor.internal.findAnnotation' call
  var tmp0 = _this__u8e3s4.xy(index);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      if (element instanceof ValueTags) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp = tmp$ret$1;
  var tmp0_safe_receiver = tmp == null || tmp instanceof ValueTags ? tmp : THROW_CCE();
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u85_1;
}
function isInlineByteString(_this__u8e3s4) {
  _init_properties_Encoding_kt__jty2h9();
  return _this__u8e3s4.sy() && isByteString(_this__u8e3s4, 0);
}
function getKeyTags(_this__u8e3s4, index) {
  _init_properties_Encoding_kt__jty2h9();
  // Inline function 'kotlinx.serialization.cbor.internal.findAnnotation' call
  var tmp0 = _this__u8e3s4.xy(index);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      if (element instanceof KeyTags) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp = tmp$ret$1;
  var tmp0_safe_receiver = tmp == null || tmp instanceof KeyTags ? tmp : THROW_CCE();
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.v85_1;
}
function get_majorTypeName(_this__u8e3s4) {
  _init_properties_Encoding_kt__jty2h9();
  switch (_this__u8e3s4 & 224) {
    case 64:
      var tmp = 'byte string';
      break;
    case 96:
      tmp = 'string';
      break;
    case 128:
      tmp = 'array';
      break;
    case 160:
      tmp = 'map';
      break;
    case 192:
      tmp = 'tag';
      break;
    case 0:
      tmp = 'unsigned integer';
      break;
    case 32:
      tmp = 'negative integer';
      break;
    case 224:
      var value = _this__u8e3s4 & 31;
      tmp = 'simple value - ' + get_simpleValueKindName(value);
      break;
    default:
      throw UnsupportedOperationException.l('Unreachable');
  }
  return tmp;
}
function getCborLabel(_this__u8e3s4, index) {
  _init_properties_Encoding_kt__jty2h9();
  // Inline function 'kotlinx.serialization.cbor.internal.findAnnotation' call
  var tmp0 = _this__u8e3s4.xy(index);
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      if (element instanceof CborLabel) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  var tmp = tmp$ret$1;
  var tmp0_safe_receiver = tmp == null || tmp instanceof CborLabel ? tmp : THROW_CCE();
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.w85_1;
}
function get_simpleValueKindName(_this__u8e3s4) {
  _init_properties_Encoding_kt__jty2h9();
  return _this__u8e3s4 === 20 ? 'false' : _this__u8e3s4 === 21 ? 'true' : _this__u8e3s4 === 22 ? 'null' : _this__u8e3s4 === 23 ? 'undefined' : _this__u8e3s4 === 24 ? 'value 32..255 in the next byte' : _this__u8e3s4 === 25 ? 'half-precision floating point number' : _this__u8e3s4 === 26 ? 'single-precision floating point number' : _this__u8e3s4 === 27 ? 'double-precision floating point number' : (28 <= _this__u8e3s4 ? _this__u8e3s4 <= 30 : false) ? 'reserved' : _this__u8e3s4 === 31 ? 'break for indefinite length items' : 'unassigned';
}
var properties_initialized_Encoding_kt_vg5col;
function _init_properties_Encoding_kt__jty2h9() {
  var state = properties_initialized_Encoding_kt_vg5col;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_Encoding_kt_vg5col = 0;
  try {
    unsignedNumberDescriptors = setOf([serializer(UInt$Companion$getInstance()).aw(), serializer_0(ULong$Companion$getInstance()).aw(), serializer_1(UByte$Companion$getInstance()).aw(), serializer_2(UShort$Companion$getInstance()).aw()]);
  } catch ($p) {
    var reason = $p;
    properties_initialized_Encoding_kt_vg5col = 2;
    staticInitializationFailure(reason);
  }
}
//region block: post-declaration
initMetadataForClass(ByteString, 'ByteString');
initMetadataForClass(Cbor, 'Cbor');
initMetadataForObject(Cbor$Default, 'Default');
initMetadataForClass(CborBuilder, 'CborBuilder');
initMetadataForClass(CborImpl, 'CborImpl');
initMetadataForClass(CborArray, 'CborArray');
initMetadataForClass(CborConfiguration, 'CborConfiguration');
initMetadataForClass(CborLabel, 'CborLabel');
initMetadataForClass(ObjectTags, 'ObjectTags');
initMetadataForClass(ValueTags, 'ValueTags');
initMetadataForClass(KeyTags, 'KeyTags');
initMetadataForClass(CborDecodingException, 'CborDecodingException');
initMetadataForClass(CborReader, 'CborReader', VOID, VOID, [Decoder]);
initMetadataForClass(CborParser, 'CborParser');
initMetadataForClass(CborListReader, 'CborListReader');
initMetadataForClass(CborMapReader, 'CborMapReader');
initMetadataForClass(ByteArrayInput, 'ByteArrayInput');
//endregion
//region block: init
Cbor$static_init_state = 1;
CborImpl$static_init_state = 1;
CborReader$static_init_state = 1;
CborListReader$static_init_state = 1;
CborMapReader$static_init_state = 1;
properties_initialized_Decoder_kt_z73zkc = 1;
properties_initialized_Encoding_kt_vg5col = 1;
//endregion
//region block: exports
export {
  Cbor_0 as Cbor2f4m7hu7pld6l,
};
//endregion

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-cbor.mjs.map
