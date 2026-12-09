import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  Enum3alwj03lh1n41 as Enum,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  VOID3gxj6tk5isa35 as VOID,
  split2bvyvnrlcifjv as split,
  lastOrNull1aq5oz189qoe1 as lastOrNull,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  ArrayList3it5z8td81qkl as ArrayList,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  copyToArray2j022khrow2yi as copyToArray,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  first58ocm7j58k3q as first,
  closeFinally1sadm0w9gt3u4 as closeFinally,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  isByteArray4nnzfn1x4o3w as isByteArray,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  decodeToString1x4faah2liw2p as decodeToString,
  constructCallableReference23y65rf941mch as constructCallableReference,
  lazy2hsh8ze7j6ikd as lazy,
  KProperty1ca4yb4wlo496 as KProperty1,
  getPropertyCallableRef3hckxc0xueiaj as getPropertyCallableRef,
  isBlank1dvkhjjvox3p0 as isBlank,
  startsWith26w8qjqapeeq6 as startsWith,
  orPromise1iucc2to2udt2 as orPromise,
  RuntimeException1r3t0zl97011n as RuntimeException,
  $3l5vvh8yg0ier as $,
} from './kotlin-kotlin-stdlib.mjs';
import { toByteArray1i3ns5jnoqlv6 as toByteArray } from './ktor-ktor-io.mjs';
import {
  ContentType$Text$getInstance2n0fbbag7eq4k as ContentType$Text$getInstance,
  ContentType$Image$getInstance2m1rm2vxrh8my as ContentType$Image$getInstance,
  ContentType$Video$getInstance1fh8aeg6yml64 as ContentType$Video$getInstance,
  ContentType1svlpabm9v7iz as ContentType,
  ContentType$Application$getInstance3vhi2qmce4cj0 as ContentType$Application$getInstance,
  URLBuilder1nlnzfhn643pn as URLBuilder,
  takeFromkqlcz7c6dx2r as takeFrom,
  ContentType$MultiPart$getInstance5h1nld8q49pe as ContentType$MultiPart$getInstance,
  contentType1lwcfjsjo0z8g as contentType,
  Headers$Companion$getInstance72dans54qq1a as Headers$Companion$getInstance,
  HeadersBuilder3h7sn3kkvu98m as HeadersBuilder,
  append2z8giuo6jcxrf as append,
  OutgoingContent3t2ohmyam9o76 as OutgoingContent,
  NullBody$instance22vwyocs8eppk as NullBody$instance,
  Parameters$Companion$getInstance25cbdbruarm2m as Parameters$Companion$getInstance,
  ParametersBuilder1ry9ntvvg567r as ParametersBuilder,
  HttpMethod$Companion$getInstance29j9s2wnmk34z as HttpMethod$Companion$getInstance,
  ByteArrayContent9zol65b22hp0 as ByteArrayContent,
  Urlowwyg1lanrqp as Url,
} from './ktor-ktor-http.mjs';
import {
  HttpClient3584jcajl7sef as HttpClient,
  HttpRequestBuilder15f2nnx9sjuv1 as HttpRequestBuilder,
  url1ln4fngdmzeq5 as url,
  headers24pki7ce1busg as headers,
  timeout39ggydbhmf7b9 as timeout,
  FormBuilder2h86ly8mj760k as FormBuilder,
  formData16t43gxqji6d8 as formData,
  MultiPartFormDataContent67pixgga9hu4 as MultiPartFormDataContent,
  FormDataContent25s3w8cik3m7q as FormDataContent,
  HttpStatement3zxb33q8lku as HttpStatement,
  ProxyBuilder$instance1fqpnkd31ded1 as ProxyBuilder$instance,
} from './ktor-ktor-client-core.mjs';
import {
  TypeInfo2nbxsuf4v8os2 as TypeInfo,
  toMap1agg4casweo9p as toMap,
} from './ktor-ktor-utils.mjs';
import { Jsonsmkyu9xjl7fv as Json } from './kotlinx-serialization-kotlinx-serialization-json.mjs';
import {
  CompletableDeferred2lnqvsbvx74d3 as CompletableDeferred,
  Job$Key$instancepi2bbb0csu5f as Job$Key$instance,
  launch1c91vkjzdi9sd as launch,
  cancel36mj9lv3a0whl as cancel,
  Dispatchers$getInstance128lm494a5r5s as Dispatchers$getInstance,
  SupervisorJobythnfxkr3jxc as SupervisorJob,
  CoroutineScopelux7s7zphw7e as CoroutineScope,
} from './kotlinx-coroutines-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class HttpParameter$Type extends Enum {}
class HttpParameter$Companion {
  k45(key, value) {
    return new HttpParameter(HttpParameter$Type$QUERY$getInstance(), key, value);
  }
  l45(key, fileName, fileBody) {
    return new HttpParameter(HttpParameter$Type$FILE$getInstance(), key, null, fileName, fileBody);
  }
  m45(json) {
    return new HttpParameter(HttpParameter$Type$JSON$getInstance(), 'json', null, 'file.json', toByteArray(json));
  }
}
class HttpParameter {
  constructor(type, key, value, fileName, fileBody) {
    value = value === VOID ? null : value;
    fileName = fileName === VOID ? null : fileName;
    fileBody = fileBody === VOID ? null : fileBody;
    this.n45_1 = type;
    this.o45_1 = key;
    this.p45_1 = value;
    this.q45_1 = fileName;
    this.r45_1 = fileBody;
  }
  s45() {
    var tmp0_safe_receiver = this.q45_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['.']);
    return tmp1_safe_receiver == null ? null : lastOrNull(tmp1_safe_receiver);
  }
  t45() {
    switch (this.s45()) {
      case 'txt':
        return ContentType$Text$getInstance().b32_1;
      case 'html':
        return ContentType$Text$getInstance().e32_1;
      case 'css':
        return ContentType$Text$getInstance().c32_1;
      case 'csv':
        return ContentType$Text$getInstance().d32_1;
      case 'jpg':
      case 'jpeg':
        return ContentType$Image$getInstance().i31_1;
      case 'png':
        return ContentType$Image$getInstance().k31_1;
      case 'gif':
        return ContentType$Image$getInstance().f31_1;
      case 'svg':
        return ContentType$Image$getInstance().l31_1;
      case 'mpeg':
        return ContentType$Video$getInstance().m32_1;
      case 'mp4':
        return ContentType$Video$getInstance().n32_1;
      case 'mov':
        return ContentType$Video$getInstance().p32_1;
      case 'webm':
        return ContentType.y2z('video', 'webm');
      case 'json':
        return ContentType$Application$getInstance().g30_1;
      case 'xml':
        return ContentType$Application$getInstance().m30_1;
      case 'zip':
        return ContentType$Application$getInstance().p30_1;
      case 'pdf':
        return ContentType$Application$getInstance().s30_1;
    }
    return ContentType$Application$getInstance().j30_1;
  }
}
class HttpRequest {
  constructor() {
    this.u45_1 = 'https';
    this.v45_1 = null;
    this.w45_1 = null;
    this.x45_1 = null;
    this.y45_1 = null;
    this.z45_1 = null;
    this.a46_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableListOf' call
    this.b46_1 = ArrayList.q4();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.c46_1 = LinkedHashMap.r7();
    this.d46_1 = false;
    this.e46_1 = false;
    this.f46_1 = true;
    this.g46_1 = false;
    this.h46_1 = null;
    this.i46_1 = null;
    this.j46_1 = null;
  }
  m46(url) {
    // Inline function 'kotlin.also' call
    this.y45_1 = url;
    return this;
  }
  n46(accept) {
    // Inline function 'kotlin.also' call
    this.z45_1 = accept;
    return this;
  }
  o46(key, value) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.set' call
    this.c46_1.t6(key, value);
    return this;
  }
  p46(skipSSLValidation) {
    // Inline function 'kotlin.also' call
    this.g46_1 = skipSSLValidation;
    return this;
  }
  q46(key, value) {
    // Inline function 'kotlin.also' call
    this.b46_1.n4(HttpParameter$Companion$instance.k45(key, toString(value)));
    return this;
  }
  r46(queries) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = queries.z4().y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      // Inline function 'kotlin.collections.component1' call
      var k = element.a5();
      // Inline function 'kotlin.collections.component2' call
      var v = element.b5();
      this.q46(k, v);
    }
    return this;
  }
  l45(key, fileName, fileBody) {
    // Inline function 'kotlin.also' call
    this.b46_1.n4(HttpParameter$Companion$instance.l45(key, fileName, fileBody));
    return this;
  }
  m45(json) {
    // Inline function 'kotlin.also' call
    this.b46_1.n4(HttpParameter$Companion$instance.m45(json));
    return this;
  }
  *s46($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().v37_1, $completion);
  }
  *t46($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().w37_1, $completion);
  }
}
class HttpResponse$Companion {
  constructor() {
    HttpResponse$Companion$instance = this;
    this.k46_1 = Json(VOID, HttpResponse$Companion$HttpResponse$Companion$mapper$lambda);
  }
  *l46(response, $completion) {
    var tmp = response.j3p().t3a_1;
    var tmp_0 = toMap(response.u37());
    // Inline function 'io.ktor.client.call.body' call
    var tmp_1 = response.h3p();
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp_2 = PrimitiveClasses$getInstance().vg();
    var tmp_3 = !(null == null) && isByteArray(null);
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_4;
    try {
      tmp_4 = createKType(PrimitiveClasses$getInstance().vg(), arrayOf([]), false);
    } catch ($p) {
      var tmp_5;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_5 = null;
      } else {
        throw $p;
      }
      tmp_4 = tmp_5;
    }
    var tmp$ret$2 = tmp_4;
    var tmp$ret$1 = new TypeInfo(tmp_2, tmp_3, tmp$ret$2);
    var tmp_6 = ensureNotNull(yield* tmp_1.g3p(tmp$ret$1, $completion));
    var tmp$ret$0 = isByteArray(tmp_6) ? tmp_6 : THROW_CCE();
    return new HttpResponse(tmp, tmp_0, tmp$ret$0);
  }
}
class HttpResponse {
  constructor(status, headers, body) {
    HttpResponse$Companion$getInstance();
    HttpResponse$static_init();
    this.u46_1 = status;
    this.v46_1 = headers;
    this.w46_1 = body;
    this.x46_1 = lazy(HttpResponse$HttpResponse$stringBody$delegate$lambda(this));
  }
  y46() {
    var tmp0 = this.x46_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('stringBody', 1, tmp, HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf(), null);
    return tmp0.b5();
  }
}
class WebsocketRequest {
  constructor() {
    this.z46_1 = 'ws';
    this.a47_1 = null;
    this.b47_1 = null;
    this.c47_1 = null;
    this.d47_1 = null;
    this.e47_1 = null;
    this.f47_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.g47_1 = LinkedHashMap.r7();
    this.h47_1 = WebsocketRequest$WebsocketRequest$textListener$slambda();
    this.i47_1 = WebsocketRequest$WebsocketRequest$bytesListener$slambda();
    this.j47_1 = WebsocketRequest$WebsocketRequest$onOpenListener$lambda;
    this.k47_1 = WebsocketRequest$WebsocketRequest$onCloseListener$lambda;
    this.l47_1 = WebsocketRequest$WebsocketRequest$onErrorListener$lambda;
    this.m47_1 = null;
    this.n47_1 = CompletableDeferred();
    this.o47_1 = false;
    this.p47_1 = CoroutineScope(Dispatchers$getInstance().g2e_1.dn(SupervisorJob()));
  }
  q47(url) {
    // Inline function 'kotlin.also' call
    this.d47_1 = url;
    return this;
  }
  *r47($completion) {
    return yield* /*#__NOINLINE__*/WebsocketRequest$start(this, $completion);
  }
  x8() {
    if (!this.o47_1) {
      this.o47_1 = true;
      this.k47_1(this);
    }
    var tmp0_safe_receiver = this.m47_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close();
    }
    this.m47_1 = null;
    this.n47_1.v29(Unit$instance);
    cancel(this.p47_1);
  }
}
//endregion
var HttpParameter$Type$static_init_state;
function HttpParameter$Type$static_init() {
  var state = HttpParameter$Type$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HttpParameter$Type);
  }
  HttpParameter$Type$static_init_state = 0;
  try {
    HttpParameter$Type$QUERY$instance = new HttpParameter$Type('QUERY', 0);
    HttpParameter$Type$PARAM$instance = new HttpParameter$Type('PARAM', 1);
    HttpParameter$Type$FILE$instance = new HttpParameter$Type('FILE', 2);
    HttpParameter$Type$JSON$instance = new HttpParameter$Type('JSON', 3);
  } catch ($p) {
    var reason = $p;
    HttpParameter$Type$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var HttpParameter$Type$QUERY$instance;
var HttpParameter$Type$PARAM$instance;
var HttpParameter$Type$FILE$instance;
var HttpParameter$Type$JSON$instance;
function HttpParameter$Type$QUERY$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$QUERY$instance;
}
function HttpParameter$Type$PARAM$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$PARAM$instance;
}
function HttpParameter$Type$FILE$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$FILE$instance;
}
function HttpParameter$Type$JSON$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$JSON$instance;
}
var HttpParameter$Companion$instance;
function *HttpRequest$proceed($this, method, $completion) {
  var req = $this;
  var tmp0 = HttpClient(HttpRequest$HttpRequest$proceed$lambda(req));
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.use' call
    var exception = null;
    try {
      var tmp0_safe_receiver = $this.z45_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.set' call
        $this.c46_1.t6('Accept', tmp0_safe_receiver);
      }
      var tmp1_safe_receiver = $this.a46_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp0_0 = $this.c46_1;
        // Inline function 'kotlin.collections.set' call
        var key = 'User-Agent';
        tmp0_0.t6(key, tmp1_safe_receiver);
      }
      var tmp = HttpResponse$Companion$getInstance();
      // Inline function 'io.ktor.client.request.request' call
      // Inline function 'kotlin.apply' call
      var this_0 = new HttpRequestBuilder();
      this_0.g3o_1 = method;
      if (!(req.y45_1 == null)) {
        // Inline function 'kotlin.checkNotNull' call
        var tmp0_1 = req.y45_1;
        var tmp$ret$12;
        $l$block: {
          // Inline function 'kotlin.checkNotNull' call
          if (tmp0_1 == null) {
            var message = 'Required value was null.';
            throw IllegalStateException.k1(toString(message));
          } else {
            tmp$ret$12 = tmp0_1;
            break $l$block;
          }
        }
        var tmp_0 = tmp$ret$12;
        takeFrom(this_0.f3o_1, URLBuilder(tmp_0));
      } else {
        url(this_0, req.u45_1, req.v45_1, req.x45_1, req.w45_1);
      }
      headers(this_0, HttpRequest$HttpRequest$proceed$lambda_0(req));
      timeout(this_0, HttpRequest$HttpRequest$proceed$lambda_1(req));
      if (!$this.d46_1 && !$this.e46_1 && req.b46_1.o4() === 1 && HttpRequest$canSendOnly($this, first(req.b46_1))) {
        var param = first(req.b46_1);
        // Inline function 'io.ktor.client.request.setBody' call
        var body = new ByteArrayContent(ensureNotNull(param.r45_1), param.t45());
        if (body == null) {
          this_0.i3o_1 = NullBody$instance;
          // Inline function 'io.ktor.util.reflect.typeInfo' call
          var tmp_1 = getKClass(ByteArrayContent);
          var tmp_2 = null instanceof ByteArrayContent;
          // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
          var tmp_3;
          try {
            tmp_3 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
          } catch ($p) {
            var tmp_4;
            if ($p instanceof Error) {
              var _unused_var__etf5q3 = $p;
              tmp_4 = null;
            } else {
              throw $p;
            }
            tmp_3 = tmp_4;
          }
          var tmp$ret$16 = tmp_3;
          var tmp$ret$15 = new TypeInfo(tmp_1, tmp_2, tmp$ret$16);
          this_0.z3r(tmp$ret$15);
        } else {
          if (body instanceof OutgoingContent) {
            this_0.i3o_1 = body;
            this_0.z3r(null);
          } else {
            this_0.i3o_1 = body;
            // Inline function 'io.ktor.util.reflect.typeInfo' call
            var tmp_5 = getKClass(ByteArrayContent);
            var tmp_6 = null instanceof ByteArrayContent;
            // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
            var tmp_7;
            try {
              tmp_7 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
            } catch ($p_0) {
              var tmp_8;
              if ($p_0 instanceof Error) {
                var _unused_var__etf5q3_0 = $p_0;
                tmp_8 = null;
              } else {
                throw $p_0;
              }
              tmp_7 = tmp_8;
            }
            var tmp$ret$18 = tmp_7;
            var tmp$ret$17 = new TypeInfo(tmp_5, tmp_6, tmp$ret$18);
            this_0.z3r(tmp$ret$17);
          }
        }
      } else {
        if (method.equals(HttpMethod$Companion$getInstance().v37_1)) {
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s = req.b46_1.y3();
          while (_iterator__ex2g4s.z3()) {
            var element = _iterator__ex2g4s.a4();
            if (element.n45_1.f4_1 === 0) {
              this_0.f3o_1.i3b_1.l2u(element.o45_1, ensureNotNull(element.p45_1));
            } else {
              throw IllegalStateException.k1('Request Body is not supported in the GET method.');
            }
          }
        } else {
          // Inline function 'kotlin.collections.filter' call
          var tmp0_2 = req.b46_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination = ArrayList.q4();
          var _iterator__ex2g4s_0 = tmp0_2.y3();
          while (_iterator__ex2g4s_0.z3()) {
            var element_0 = _iterator__ex2g4s_0.a4();
            if (element_0.n45_1.equals(HttpParameter$Type$QUERY$getInstance())) {
              destination.n4(element_0);
            }
          }
          var queries = destination;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_3 = req.b46_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination_0 = ArrayList.q4();
          var _iterator__ex2g4s_1 = tmp0_3.y3();
          while (_iterator__ex2g4s_1.z3()) {
            var element_1 = _iterator__ex2g4s_1.a4();
            if (element_1.n45_1.equals(HttpParameter$Type$PARAM$getInstance())) {
              destination_0.n4(element_1);
            }
          }
          var params = destination_0;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_4 = req.b46_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination_1 = ArrayList.q4();
          var _iterator__ex2g4s_2 = tmp0_4.y3();
          while (_iterator__ex2g4s_2.z3()) {
            var element_2 = _iterator__ex2g4s_2.a4();
            if (element_2.n45_1.equals(HttpParameter$Type$FILE$getInstance())) {
              destination_1.n4(element_2);
            }
          }
          var files = destination_1;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!queries.w3()) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_3 = queries.y3();
            while (_iterator__ex2g4s_3.z3()) {
              var element_3 = _iterator__ex2g4s_3.a4();
              this_0.f3o_1.i3b_1.l2u(element_3.o45_1, ensureNotNull(element_3.p45_1));
            }
          }
          var tmp_9;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!params.w3()) {
            tmp_9 = true;
          } else {
            // Inline function 'kotlin.collections.isNotEmpty' call
            tmp_9 = !files.w3();
          }
          if (tmp_9) {
            if ($this.e46_1) {
              // Inline function 'kotlin.collections.isNotEmpty' call
              if (!files.w3()) {
                throw IllegalStateException.k1('ApplicationFormUrlEncoded cannot send files.');
              }
              contentType(this_0, ContentType$Application$getInstance().r30_1);
              // Inline function 'io.ktor.http.Parameters$Companion.build' call
              Parameters$Companion$getInstance();
              // Inline function 'kotlin.apply' call
              var this_1 = ParametersBuilder();
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_4 = params.y3();
              while (_iterator__ex2g4s_4.z3()) {
                var element_4 = _iterator__ex2g4s_4.a4();
                this_1.l2u(element_4.o45_1, ensureNotNull(element_4.p45_1));
              }
              var tmp$ret$36 = this_1.w32();
              // Inline function 'io.ktor.client.request.setBody' call
              var body_0 = new FormDataContent(tmp$ret$36);
              if (body_0 == null) {
                this_0.i3o_1 = NullBody$instance;
                // Inline function 'io.ktor.util.reflect.typeInfo' call
                var tmp_10 = getKClass(FormDataContent);
                var tmp_11 = null instanceof FormDataContent;
                // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                var tmp_12;
                try {
                  tmp_12 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                } catch ($p_1) {
                  var tmp_13;
                  if ($p_1 instanceof Error) {
                    var _unused_var__etf5q3_1 = $p_1;
                    tmp_13 = null;
                  } else {
                    throw $p_1;
                  }
                  tmp_12 = tmp_13;
                }
                var tmp$ret$43 = tmp_12;
                var tmp$ret$42 = new TypeInfo(tmp_10, tmp_11, tmp$ret$43);
                this_0.z3r(tmp$ret$42);
              } else {
                if (body_0 instanceof OutgoingContent) {
                  this_0.i3o_1 = body_0;
                  this_0.z3r(null);
                } else {
                  this_0.i3o_1 = body_0;
                  // Inline function 'io.ktor.util.reflect.typeInfo' call
                  var tmp_14 = getKClass(FormDataContent);
                  var tmp_15 = null instanceof FormDataContent;
                  // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                  var tmp_16;
                  try {
                    tmp_16 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                  } catch ($p_2) {
                    var tmp_17;
                    if ($p_2 instanceof Error) {
                      var _unused_var__etf5q3_2 = $p_2;
                      tmp_17 = null;
                    } else {
                      throw $p_2;
                    }
                    tmp_16 = tmp_17;
                  }
                  var tmp$ret$45 = tmp_16;
                  var tmp$ret$44 = new TypeInfo(tmp_14, tmp_15, tmp$ret$45);
                  this_0.z3r(tmp$ret$44);
                }
              }
            } else {
              contentType(this_0, ContentType$MultiPart$getInstance().u31_1);
              // Inline function 'io.ktor.client.request.forms.formData' call
              // Inline function 'kotlin.apply' call
              var this_2 = new FormBuilder();
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_5 = params.y3();
              while (_iterator__ex2g4s_5.z3()) {
                var element_5 = _iterator__ex2g4s_5.a4();
                this_2.g42(element_5.o45_1, ensureNotNull(element_5.p45_1));
              }
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_6 = files.y3();
              while (_iterator__ex2g4s_6.z3()) {
                var element_6 = _iterator__ex2g4s_6.a4();
                var tmp_18 = ensureNotNull(element_6.r45_1);
                // Inline function 'io.ktor.http.Headers$Companion.build' call
                Headers$Companion$getInstance();
                // Inline function 'kotlin.apply' call
                var this_3 = new HeadersBuilder();
                append(this_3, 'Content-Type', element_6.t45());
                this_3.l2u('Content-Disposition', 'filename=' + element_6.q45_1);
                var tmp$ret$53 = this_3.w32();
                this_2.h42(element_6.o45_1, tmp_18, tmp$ret$53);
              }
              // Inline function 'kotlin.collections.toTypedArray' call
              var this_4 = this_2.i42();
              var tmp$ret$56 = copyToArray(this_4);
              var tmp$ret$46 = formData(tmp$ret$56.slice());
              // Inline function 'io.ktor.client.request.setBody' call
              var body_1 = new MultiPartFormDataContent(tmp$ret$46);
              if (body_1 == null) {
                this_0.i3o_1 = NullBody$instance;
                // Inline function 'io.ktor.util.reflect.typeInfo' call
                var tmp_19 = getKClass(MultiPartFormDataContent);
                var tmp_20 = null instanceof MultiPartFormDataContent;
                // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                var tmp_21;
                try {
                  tmp_21 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                } catch ($p_3) {
                  var tmp_22;
                  if ($p_3 instanceof Error) {
                    var _unused_var__etf5q3_3 = $p_3;
                    tmp_22 = null;
                  } else {
                    throw $p_3;
                  }
                  tmp_21 = tmp_22;
                }
                var tmp$ret$59 = tmp_21;
                var tmp$ret$58 = new TypeInfo(tmp_19, tmp_20, tmp$ret$59);
                this_0.z3r(tmp$ret$58);
              } else {
                if (body_1 instanceof OutgoingContent) {
                  this_0.i3o_1 = body_1;
                  this_0.z3r(null);
                } else {
                  this_0.i3o_1 = body_1;
                  // Inline function 'io.ktor.util.reflect.typeInfo' call
                  var tmp_23 = getKClass(MultiPartFormDataContent);
                  var tmp_24 = null instanceof MultiPartFormDataContent;
                  // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                  var tmp_25;
                  try {
                    tmp_25 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                  } catch ($p_4) {
                    var tmp_26;
                    if ($p_4 instanceof Error) {
                      var _unused_var__etf5q3_4 = $p_4;
                      tmp_26 = null;
                    } else {
                      throw $p_4;
                    }
                    tmp_25 = tmp_26;
                  }
                  var tmp$ret$61 = tmp_25;
                  var tmp$ret$60 = new TypeInfo(tmp_23, tmp_24, tmp$ret$61);
                  this_0.z3r(tmp$ret$60);
                }
              }
            }
          }
        }
      }
      // Inline function 'io.ktor.client.request.request' call
      var tmp$ret$8 = yield* (new HttpStatement(this_0, tmp0)).q43($completion);
      tmp$ret$0 = yield* tmp.l46(tmp$ret$8, $completion);
      break $l$block_0;
    } catch ($p_5) {
      if ($p_5 instanceof Error) {
        var e = $p_5;
        exception = e;
        throw e;
      } else {
        throw $p_5;
      }
    }
    finally {
      closeFinally(tmp0, exception);
    }
  }
  return tmp$ret$0;
}
function HttpRequest$canSendOnly($this, param) {
  if (param.n45_1.equals(HttpParameter$Type$JSON$getInstance()))
    return true;
  var tmp0_subject = param.t45();
  return tmp0_subject.equals(ContentType$Application$getInstance().g30_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().i31_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().k31_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().f31_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().m32_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().n32_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().p32_1) ? true : tmp0_subject.equals(ContentType.y2z('video', 'webm')) ? true : false;
}
function HttpRequest$HttpRequest$proceed$lambda($req) {
  return ($this$HttpClient) => {
    applySystemProxy($this$HttpClient);
    if ($req.g46_1) {
      applySkipSSLValidation($this$HttpClient);
    }
    $this$HttpClient.r3n_1 = $req.f46_1;
    return Unit$instance;
  };
}
function HttpRequest$HttpRequest$proceed$lambda_0($req) {
  return ($this$headers) => {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = $req.c46_1.z4().y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      // Inline function 'kotlin.collections.component1' call
      var k = element.a5();
      // Inline function 'kotlin.collections.component2' call
      var v = element.b5();
      $this$headers.l2u(k, v);
    }
    return Unit$instance;
  };
}
function HttpRequest$HttpRequest$proceed$lambda_1($req) {
  return ($this$timeout) => {
    $this$timeout.v3x($req.h46_1);
    $this$timeout.w3x($req.i46_1);
    $this$timeout.x3x($req.j46_1);
    return Unit$instance;
  };
}
var HttpResponse$Companion$instance;
function HttpResponse$Companion$getInstance() {
  HttpResponse$static_init();
  return HttpResponse$Companion$instance;
}
function HttpResponse$Companion$HttpResponse$Companion$mapper$lambda($this$Json) {
  $this$Json.j1l_1 = true;
  return Unit$instance;
}
var HttpResponse$static_init_state;
function HttpResponse$static_init() {
  var state = HttpResponse$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HttpResponse);
  }
  HttpResponse$static_init_state = 0;
  try {
    if (HttpResponse$Companion$instance === VOID)
      new HttpResponse$Companion();
  } catch ($p) {
    var reason = $p;
    HttpResponse$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function HttpResponse$HttpResponse$stringBody$delegate$lambda(this$0) {
  return () => decodeToString(this$0.w46_1);
}
function HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf() {
  return constructCallableReference((p0) => p0.y46(), 1, 0, 32);
}
function applySystemProxy(_this__u8e3s4) {
  var proxyUrl = proxyUrlFromEnv();
  // Inline function 'kotlin.text.isNullOrBlank' call
  if (!(proxyUrl == null || isBlank(proxyUrl))) {
    _this__u8e3s4.o3o(applySystemProxy$lambda(proxyUrl));
  }
}
function applySystemProxy$lambda($proxyUrl) {
  return ($this$engine) => {
    $this$engine.k3s_1 = ProxyBuilder$instance.j45(Url($proxyUrl));
    return Unit$instance;
  };
}
function applySkipSSLValidation(_this__u8e3s4) {
  throw IllegalStateException.k1('Skip SSL Validation is not supported on JS target.');
}
function proxyUrlFromEnv() {
  return null;
}
function *WebsocketRequest$start($this, $completion) {
  var wsUrl = WebsocketRequest$buildUrl($this);
  var opened = CompletableDeferred();
  $this.n47_1 = CompletableDeferred();
  $this.o47_1 = false;
  var socket = new WebSocket(wsUrl);
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  socket.binaryType = 'arraybuffer';
  $this.m47_1 = socket;
  socket.onopen = WebsocketRequest$WebsocketRequest$start$lambda(opened, $this);
  socket.onclose = WebsocketRequest$WebsocketRequest$start$lambda_0($this, opened);
  socket.onerror = WebsocketRequest$WebsocketRequest$start$lambda_1($this, opened);
  socket.onmessage = WebsocketRequest$WebsocketRequest$start$lambda_2($this);
  // Inline function 'kotlin.js.getCoroutineContext' call
  var tmp0_safe_receiver = $completion.ge().se(Job$Key$instance);
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.v24(WebsocketRequest$WebsocketRequest$start$lambda_3($this));
  }
  yield* opened.d26($completion);
  yield* $this.n47_1.d26($completion);
  return $this;
}
function WebsocketRequest$buildUrl($this) {
  var tmp0_safe_receiver = $this.d47_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  var s = $this.z46_1 === 'ws' || $this.z46_1 === 'wss' ? $this.z46_1 : 'wss';
  var tmp0 = $this.a47_1;
  var tmp$ret$2;
  $l$block: {
    // Inline function 'kotlin.checkNotNull' call
    if (tmp0 == null) {
      var message = 'host must be set';
      throw IllegalStateException.k1(toString(message));
    } else {
      tmp$ret$2 = tmp0;
      break $l$block;
    }
  }
  var h = tmp$ret$2;
  var tmp1_safe_receiver = $this.c47_1;
  var tmp;
  if (tmp1_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = ':' + tmp1_safe_receiver;
  }
  var tmp2_elvis_lhs = tmp;
  var p = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
  var tmp3_safe_receiver = $this.b47_1;
  var tmp_0;
  if (tmp3_safe_receiver == null) {
    tmp_0 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_0 = startsWith(tmp3_safe_receiver, '/') ? tmp3_safe_receiver : '/' + tmp3_safe_receiver;
  }
  var tmp4_elvis_lhs = tmp_0;
  var pathPart = tmp4_elvis_lhs == null ? '' : tmp4_elvis_lhs;
  return s + '://' + h + p + pathPart;
}
function WebsocketRequest$WebsocketRequest$textListener$slambda() {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$bytesListener$slambda() {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$onOpenListener$lambda(it) {
  return Unit$instance;
}
function WebsocketRequest$WebsocketRequest$onCloseListener$lambda(it) {
  return Unit$instance;
}
function WebsocketRequest$WebsocketRequest$onErrorListener$lambda(it) {
  return Unit$instance;
}
function WebsocketRequest$WebsocketRequest$start$lambda($opened, this$0) {
  return (it) => {
    $opened.v29(Unit$instance);
    var tmp;
    try {
      this$0.j47_1(this$0);
      tmp = Unit$instance;
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        this$0.l47_1(RuntimeException.v('onOpenListener failed', e));
        tmp_0 = Unit$instance;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda_0(this$0, $opened) {
  return (it) => {
    this$0.m47_1 = null;
    if (!$opened.o24()) {
      $opened.w29(RuntimeException.m('WebSocket closed before open'));
    }
    if (!this$0.o47_1) {
      this$0.o47_1 = true;
      this$0.k47_1(this$0);
    }
    return this$0.n47_1.v29(Unit$instance);
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda_1(this$0, $opened) {
  return (_unused_var__etf5q3) => {
    var ex = RuntimeException.m('WebSocket error');
    this$0.l47_1(ex);
    if (!$opened.o24()) {
      $opened.w29(ex);
    }
    return Unit$instance;
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, $data) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    yield* $(this$0.h47_1($data, $completion), $completion);
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, $bytes) {
  return constructCallableReference(($this$launch, $completion) => orPromise($completion, function *($completion) {
    yield* $(this$0.i47_1($bytes, $completion), $completion);
    return Unit$instance;
  }), 1);
}
function WebsocketRequest$WebsocketRequest$start$lambda_2(this$0) {
  return (event) => {
    var data = event.data;
    if (!(data == null) && typeof data === 'string') {
      launch(this$0.p47_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, data));
    } else {
      if (data instanceof ArrayBuffer) {
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var bytes = new Int8Array(data);
        launch(this$0.p47_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, bytes));
      }
    }
    return Unit$instance;
  };
}
function WebsocketRequest$WebsocketRequest$start$lambda_3(this$0) {
  return (it) => {
    var tmp0_safe_receiver = this$0.m47_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close();
    }
    cancel(this$0.p47_1);
    return Unit$instance;
  };
}
//region block: post-declaration
initMetadataForClass(HttpParameter$Type, 'Type');
initMetadataForCompanion(HttpParameter$Companion);
initMetadataForClass(HttpParameter, 'HttpParameter');
initMetadataForClass(HttpRequest, 'HttpRequest', HttpRequest, VOID, VOID, [0, 1]);
initMetadataForCompanion(HttpResponse$Companion, VOID, VOID, [1]);
initMetadataForClass(HttpResponse, 'HttpResponse');
initMetadataForClass(WebsocketRequest, 'WebsocketRequest', WebsocketRequest, VOID, VOID, [0, 1]);
//endregion
//region block: init
HttpParameter$Type$static_init_state = 1;
HttpParameter$Companion$instance = new HttpParameter$Companion();
HttpResponse$static_init_state = 1;
//endregion
//region block: exports
export {
  WebsocketRequest as WebsocketRequest38pjwt1m63ieg,
  HttpRequest as HttpRequest3gg7t5d9j2hk9,
};
//endregion

//# sourceMappingURL=khttpclient.mjs.map
