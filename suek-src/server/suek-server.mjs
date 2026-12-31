import{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes: randomBytes2, createHash } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes2(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// src/server.js
import http from "node:http";
import { randomBytes, randomInt } from "node:crypto";

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// src/map.js
var CELL = 3;
var N = 128;
var SIZE = CELL * N;
var HALF = SIZE / 2;
var cl = (v, a, b) => v < a ? a : v > b ? b : v;
var mix = (a, b, t) => a + (b - a) * t;
var sm = (a, b, v) => {
  const t = cl((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
var hs = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var vn = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(hs(i, j), hs(i + 1, j), a), mix(hs(i, j + 1), hs(i + 1, j + 1), a), b) * 2 - 1;
};
var segD = (x, z, a, b) => {
  const dx = b[0] - a[0], dz = b[1] - a[1], t = cl(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1), ex = x - a[0] - dx * t, ez = z - a[1] - dz * t;
  return Math.sqrt(ex * ex + ez * ez);
};
var lineD = (x, z, L) => {
  let m = 1e9;
  for (let i = 1; i < L.length; i++) {
    const d = segD(x, z, L[i - 1], L[i]);
    if (d < m) m = d;
  }
  return m;
};
var curve = (P, closed, n = 6) => {
  const o = [], m = P.length, g = (i) => closed ? P[(i + m) % m] : P[cl(i, 0, m - 1)];
  for (let i = 0; i < (closed ? m : m - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3)));
    }
  }
  o.push(closed ? o[0].slice() : P[m - 1].slice());
  return o;
};
var r2 = ([x, z]) => [-x, -z];
var r4 = ([x, z]) => [-z, x];
var rotN = (p, k, f) => {
  for (let i = 0; i < k; i++) p = f(p);
  return p;
};
function isle() {
  const loop2 = curve([[-118, -18], [-101, -58], [-56, -78], [-4, -72], [50, -82], [99, -64], [121, -18], [117, 32], [84, 68], [32, 61], [-20, 73], [-74, 65], [-111, 28]], 1, 5);
  const R2 = [{ l: loop2, w: 13 }, { l: curve([[-101, -58], [-130, -92], [-150, -140], [-196, -170]], 0), w: 13 }, { l: curve([[50, -82], [64, -120], [60, -160], [76, -196]], 0), w: 9 }, { l: curve([[121, -18], [150, -34], [170, -28], [196, -44]], 0), w: 9 }, { l: curve([[84, 68], [104, 104], [98, 150], [112, 196]], 0), w: 15 }];
  const bridges = [{ x: -4, z: -72, l: 36, d: 1 }, { x: 119, z: 8, l: 36, d: 0 }, { x: -20, z: 73, l: 36, d: 1 }, { x: -116, z: 6, l: 36, d: 0 }, { x: 62, z: -138, l: 28, d: 0 }, { x: 102, z: 128, l: 40, d: 0 }];
  const roads = [[[-104, 6], [-60, 4], [-6, 2], [60, 6], [107, 8]], [[-4, -60], [-6, 2], [-20, 60]], [[-4, -86], [-10, -120], [-22, -150]], [[131, 8], [150, 30], [156, 70]], [[-20, 86], [-30, 116], [-40, 150]], [[-129, 6], [-150, 10], [-160, 40]], [[-10, -120], [40, -138], [62, -138], [110, -132], [140, -100]], [[-30, 116], [30, 130], [80, 128], [124, 128], [150, 110], [156, 70]], [[-22, -150], [-80, -150], [-110, -120]]];
  const wall = curve([[-98, -16], [-84, -44], [-50, -61], [-4, -56], [46, -65], [84, -50], [102, -14], [98, 26], [74, 50], [32, 45], [-20, 56], [-68, 49], [-93, 22]], 1, 5);
  return {
    name: "\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32",
    R: R2,
    bridges,
    fords: [],
    roads,
    wall,
    gates: [[-4, -57], [101, 8], [-20, 56], [-97, 6]],
    bases: [{ x: -8, z: 18, c: 1 }, { x: -62, z: -22, c: 1 }, { x: 62, z: -24, c: 1 }, { x: -22, z: -158 }, { x: 152, z: 82 }, { x: -156, z: 52 }],
    mounds: [[-150, -60, 20, 2.4], [20, -168, 22, 2.2], [160, -110, 22, 2.6], [40, 160, 22, 2.4], [-110, 140, 24, 2.6]],
    pts: [[-64, 28, "na"], [52, 26, "mai"], [-70, -110, "na"], [36, -112, "mai"], [156, 14, "na"], [60, 102, "na"], [-86, 108, "mai"], [-160, -14, "mai"], [130, -86, "na"]],
    ruins: [["san", -38, -30, 1], ["prang", 30, -34, 1], ["viharn", 9, -34, 0.82], ["chedi", 74, 24, 0.8], ["prang", -162, 96, 1.15], ["chedi", 70, -170, 1], ["viharn", 150, -150, 1], ["chedi", 14, 150, 0.9]],
    nz: (p) => vn(p[0], p[1])
  };
}
function banks() {
  const h = curve([[0, 0], [16, -34], [22, -70], [4, -112], [-14, -150], [-8, -200]], 0), riv = h.slice().reverse().map(r2).slice(0, -1).reverse(), L = [...h.slice().reverse(), ...h.map(r2).slice(1)];
  const S = (a) => [...a, ...a.map(r2)], Q = (a) => [...a, ...a.map((o) => [...r2(o), ...o.slice(2)])], Qr = (a) => [...a, ...a.map((o) => [o[0], -o[1], -o[2], o[3]])];
  const roads = [[[-132, 44], [-80, 30], [-18, 0], [18, 0]], [[-132, 44], [-110, -30], [-70, -90], [-24, -112], [6, -112]], [[-80, 30], [-60, 84], [-28, 112]]];
  return {
    name: "\u0E2A\u0E2D\u0E07\u0E1D\u0E31\u0E48\u0E07\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",
    R: [{ l: L, w: 14 }],
    bridges: [{ x: 0, z: 0, l: 42, d: 0 }],
    fords: [[4, -112, 13], [-4, 112, 13]],
    roads: [...roads, ...roads.map((a) => a.map(r2))],
    bases: [{ x: -140, z: 48 }, { x: 140, z: -48 }, { x: -140, z: -70 }, { x: 140, z: 70 }],
    mounds: Q([[-70, -20, 22, 2.4], [-60, 150, 24, 2.4], [-160, -140, 24, 2.4]]),
    pts: Q([[-92, -6, "na"], [-48, 60, "mai"], [-72, -122, "na"], [-120, 120, "mai"]]),
    ruins: Qr([["prang", -46, -56, 1], ["chedi", -104, 86, 0.8]]),
    sym: 2,
    nz: (p) => (vn(p[0], p[1]) + vn(-p[0], -p[1])) * 0.7
  };
}
function four() {
  const ring = [], K = [[52, 0], [48, 22], [36.8, 36.8], [22, 48]];
  for (let i = 0; i < 4; i++) for (const p of K) ring.push(rotN(p, i, r4));
  ring.push(ring[0]);
  const arm = [[52, 0], [90, 6], [130, -6], [200, 0]], arms = [0, 1, 2, 3].map((i) => ({ l: curve(arm.map((p) => rotN(p, i, r4)), 0), w: 10 }));
  const Q = (a) => [0, 1, 2, 3].flatMap((i) => a.map((o) => [...rotN([o[0], o[1]], i, r4), ...o.slice(2)]));
  const rd = [[[128, -128], [80, -80], [37, -37], [14, -14]], [[128, -128], [134, -60], [132, -6], [134, 60]], [[128, -128], [100, -60], [90, -20]]], roads = [0, 1, 2, 3].flatMap((i) => rd.map((l) => l.map((p) => rotN(p, i, r4))));
  return {
    name: "\u0E2A\u0E35\u0E48\u0E17\u0E31\u0E1E\u0E01\u0E25\u0E32\u0E07\u0E1A\u0E36\u0E07",
    R: [{ l: ring, w: 12 }, ...arms],
    bridges: [0, 1, 2, 3].map((i) => {
      const p = rotN([132, -5], i, r4);
      return { x: p[0], z: p[1], l: 32, d: i % 2 ? 0 : 1 };
    }),
    fords: Q([[36.8, -36.8, 12]]),
    roads,
    bases: [[-134, 134], [134, -134], [134, 134], [-134, -134]].map((p) => ({ x: p[0], z: p[1] })),
    mounds: Q([[84, -140, 20, 2.4], [70, -44, 14, 1.8]]),
    pts: [...Q([[86, -104, "na"], [166, -60, "mai"]]), [14, -14, "tha"], [-14, 14, "tha"]],
    ruins: [["prang", 0, 0, 1.1], ...[0, 1, 2, 3].map((i) => ["chedi", ...rotN([110, -34], i, r4), 0.7])],
    sym: 4,
    nz: (p) => {
      let s = 0;
      for (let i = 0; i < 4; i++) {
        s += vn(p[0], p[1]);
        p = r4(p);
      }
      return s * 0.5;
    }
  };
}
var DEF = { isle, banks, four };
var cache = {};
function makeMap(id) {
  if (cache[id]) return cache[id];
  const D = DEF[id](), V = N + 1, h = new Float32Array(V * V), road = new Float32Array(V * V), padi = new Float32Array(V * V), riv = new Float32Array(V * V);
  const spots = [...D.bases.map((b) => [b.x, b.z, b.c ? 26 : 34]), ...D.pts.map((p) => [p[0], p[1], 10]), ...D.ruins.map((p) => [p[1], p[2], (p[0] === "san" ? 24 : 17) * p[3]])];
  for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) {
    const x = i * CELL - HALF, z = j * CELL - HALF, k = j * V + i, nz = (f, o) => D.nz([x / f + o, z / f + (D.sym ? o : o * 1.7)]);
    const n = (f, s) => D.sym ? D.nz([x / f, z / f]) : vn(x / f + s, z / f - s);
    let y = 1.55 + 0.4 * n(58, 11) + 0.2 * n(19, 5);
    const pd = sm(0.02, 0.22, n(66, 31)) * (1 - 0);
    y = mix(y, 0.74 + 0.05 * n(9, 3), pd);
    let pv = pd;
    for (const m of D.mounds) {
      const dx = x - m[0], dz = z - m[1], d = Math.sqrt(dx * dx + dz * dz);
      y += m[3] * (1 - sm(0, m[2], d));
      pv *= sm(m[2] * 0.6, m[2] * 1.1, d);
    }
    for (const s of spots) {
      const dx = x - s[0], dz = z - s[1], t = 1 - sm(s[2], s[2] + 12, Math.sqrt(dx * dx + dz * dz));
      y = mix(y, Math.max(y, 2.25), t);
      pv *= 1 - t;
    }
    if (D.wall) {
      const ins = inside(x, z, D.wall) ? sm(0, 10, lineD(x, z, D.wall)) : 0;
      y = mix(y, Math.max(y, 2), ins * 0.9);
      pv *= 1 - ins * 0.75;
    }
    let rd = 1e9;
    for (const l of D.roads) {
      const d = lineD(x, z, l);
      if (d < rd) rd = d;
    }
    const rt = 1 - sm(2.4, 7, rd);
    y = mix(y, Math.max(y, 2.2), rt);
    pv *= 1 - rt;
    let rv = -1e9;
    for (const r of D.R) {
      const d = r.w - lineD(x, z, r.l);
      if (d > rv) rv = d;
    }
    let fd = 0;
    for (const f of D.fords) {
      const dx = x - f[0], dz = z - f[1];
      fd = Math.max(fd, 1 - sm(f[2] * 0.6, f[2], Math.sqrt(dx * dx + dz * dz)));
    }
    const c = sm(-4.5, 4.5, rv);
    y = mix(y, mix(-4.2, -0.28, fd), c);
    pv *= 1 - c;
    h[k] = y;
    road[k] = 1 - sm(1.6, 3.4, rd);
    road[k] *= 1 - c;
    padi[k] = pv;
    riv[k] = c;
  }
  const cell = new Float32Array(N * N), blk = new Uint8Array(N * N), brg = new Uint8Array(N * N), rvc = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * V + i, c = j * N + i;
    cell[c] = (h[k] + h[k + 1] + h[k + V] + h[k + V + 1]) / 4;
    rvc[c] = (riv[k] + riv[k + 1] + riv[k + V] + riv[k + V + 1]) / 4 > 0.5 ? 1 : 0;
    if (i < 2 || j < 2 || i > N - 3 || j > N - 3) blk[c] = 1;
  }
  const ctr = (c) => [(c % N + 0.5) * CELL - HALF, (Math.floor(c / N) + 0.5) * CELL - HALF];
  for (let c = 0; c < N * N; c++) {
    const [x, z] = ctr(c);
    for (const b of D.bridges) {
      const u = b.d ? z - b.z : x - b.x, v = b.d ? x - b.x : z - b.z;
      if (Math.abs(u) <= b.l / 2 + 1 && Math.abs(v) <= 4.6) brg[c] = 1;
    }
    if (D.wall && lineD(x, z, D.wall) < 2.2) {
      let g = 0;
      for (const q of D.gates) {
        const dx = x - q[0], dz = z - q[1];
        if (dx * dx + dz * dz < 72) g = 1;
      }
      if (!g) blk[c] = 1;
    }
    for (const r of D.ruins) {
      const s = r[0] === "san" ? [19, 8] : r[0] === "viharn" ? [9, 6.5] : [8, 8];
      if (Math.abs(x - r[1]) < s[0] * r[3] && Math.abs(z - r[2]) < s[1] * r[3]) blk[c] = 2;
    }
  }
  const trees = [];
  for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) {
    const u = hs(i * 7 + 3, j * 13 + 1), x = (i + 0.5 + (hs(i, j) - 0.5) * 0.9) * 6 - HALF, z = (j + 0.5 + (hs(j, i + 99) - 0.5) * 0.9) * 6 - HALF, k = Math.round((z + HALF) / CELL) * V + Math.round((x + HALF) / CELL);
    if (road[k] > 0.02 || riv[k] > 0.35 || h[k] < 0.95 || Math.abs(x) > HALF - 3 || Math.abs(z) > HALF - 3) continue;
    let bad = 0;
    for (const s of spots) {
      const dx = x - s[0], dz = z - s[1];
      if (dx * dx + dz * dz < (s[2] + 2) * (s[2] + 2)) bad = 1;
    }
    if (D.wall && lineD(x, z, D.wall) < 4) bad = 1;
    if (bad) continue;
    const den = vn(x / 34 + 7, z / 34 - 3) + 0.18 + (riv[k] > 0.02 ? 0.35 : 0);
    if (den > u * 1.25) trees.push([x, z, hs(i + 500, j), hs(i, j + 500)]);
  }
  return cache[id] = { id, ...D, h, road, padi, riv, cell, blk, brg, rvc, trees, V };
}
function inside(x, z, L) {
  let c = false;
  for (let i = 0, j = L.length - 1; i < L.length; j = i++) {
    const a = L[i], b = L[j];
    if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}

// src/sim.js
var DT = 0.1;
var VN = 64;
var VC = SIZE / VN;
var cl2 = (v, a, b) => v < a ? a : v > b ? b : v;
var sq = Math.sqrt;
var UK = {
  dab: { n: "\u0E17\u0E2B\u0E32\u0E23\u0E14\u0E32\u0E1A", c: "i", m: 0, hp: 95, d: 11, cd: 10, r: 1.9, sp: 4.2, si: 26, rad: 0.8, cost: [50, 0], pop: 1, t: 70, vs: { s: 1.5, B: 0.55 }, d1: "\u0E16\u0E39\u0E01 \u0E41\u0E02\u0E47\u0E07\u0E41\u0E23\u0E07 \u0E0A\u0E19\u0E30\u0E17\u0E2B\u0E32\u0E23\u0E2B\u0E2D\u0E01" },
  hok: { n: "\u0E17\u0E2B\u0E32\u0E23\u0E2B\u0E2D\u0E01", c: "s", m: 0, hp: 80, d: 9, cd: 11, r: 2.7, sp: 4, si: 26, rad: 0.8, cost: [45, 10], pop: 1, t: 75, vs: { h: 2.4, e: 3.8, B: 0.45 }, d1: "\u0E0A\u0E19\u0E30\u0E0A\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E21\u0E49\u0E32" },
  tha: { n: "\u0E1E\u0E25\u0E18\u0E19\u0E39", c: "a", m: 0, hp: 54, d: 11, cd: 14, r: 24, sp: 4.1, si: 30, rad: 0.8, cost: [40, 30], pop: 1, t: 85, vs: { s: 1.35, e: 0.55, B: 0.18 }, ar: "arw", d1: "\u0E22\u0E34\u0E07\u0E44\u0E01\u0E25 \u0E22\u0E34\u0E07\u0E02\u0E49\u0E32\u0E21\u0E19\u0E49\u0E33\u0E44\u0E14\u0E49" },
  mo: { n: "\u0E2B\u0E21\u0E2D\u0E2B\u0E25\u0E27\u0E07", c: "a", m: 0, hp: 60, d: 0, cd: 10, r: 8, sp: 4.2, si: 24, rad: 0.8, cost: [70, 20], pop: 1, t: 110, vs: {}, lv: 2, d1: "\u0E23\u0E31\u0E01\u0E29\u0E32\u0E17\u0E2B\u0E32\u0E23\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E01\u0E25\u0E49" },
  ma: { n: "\u0E21\u0E49\u0E32\u0E40\u0E23\u0E47\u0E27", c: "h", m: 0, hp: 125, d: 15, cd: 10, r: 2.4, sp: 8.6, si: 42, rad: 1.3, cost: [80, 25], pop: 2, t: 110, vs: { a: 2, g: 2.2, B: 0.5 }, d1: "\u0E40\u0E23\u0E47\u0E27\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14 \u0E0A\u0E19\u0E30\u0E18\u0E19\u0E39\u0E41\u0E25\u0E30\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48" },
  chang: { n: "\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01", c: "e", m: 1, hp: 600, d: 42, cd: 19, r: 3.8, sp: 3.3, si: 30, rad: 2.3, cost: [230, 80], pop: 5, t: 260, vs: { B: 1.7, s: 0.5, i: 0.85 }, spl: 3, lv: 2, d1: "\u0E1E\u0E25\u0E31\u0E07\u0E21\u0E32\u0E01 \u0E25\u0E38\u0E22\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E44\u0E14\u0E49 \u0E41\u0E1E\u0E49\u0E17\u0E2B\u0E32\u0E23\u0E2B\u0E2D\u0E01" },
  puen: { n: "\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48", c: "g", m: 0, hp: 110, d: 80, cd: 52, r: 50, mn: 9, sp: 2.4, si: 26, rad: 1.6, cost: [90, 190], pop: 4, t: 260, vs: { B: 2.8, e: 1, b: 1.4, i: 0.36, s: 0.36, a: 0.4, h: 0.45 }, spl: 3.2, ar: "bal", lv: 3, d1: "\u0E22\u0E34\u0E07\u0E44\u0E01\u0E25\u0E21\u0E32\u0E01 \u0E40\u0E2B\u0E21\u0E32\u0E30\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22 \u0E0A\u0E49\u0E32\u0E41\u0E25\u0E30\u0E1A\u0E2D\u0E1A\u0E1A\u0E32\u0E07" },
  ruea: { n: "\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A", c: "b", m: 2, hp: 340, d: 34, cd: 27, r: 36, sp: 6.4, si: 38, rad: 2.6, cost: [80, 150], pop: 3, t: 200, vs: { B: 1.5, b: 1.2 }, spl: 2.2, ar: "bal", lv: 2, d1: "\u0E41\u0E25\u0E48\u0E19\u0E43\u0E19\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33 \u0E2B\u0E19\u0E49\u0E32\u0E19\u0E49\u0E33\u0E41\u0E25\u0E48\u0E19\u0E40\u0E02\u0E49\u0E32\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32\u0E44\u0E14\u0E49" },
  kw: { n: "\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E02\u0E49\u0E32\u0E27", c: "i", m: 0, hp: 260, d: 0, cd: 10, r: 1, sp: 2.5, si: 20, rad: 1.7, cost: [0, 0], pop: 0, t: 10, vs: {}, d1: "\u0E04\u0E38\u0E49\u0E21\u0E01\u0E31\u0E19\u0E43\u0E2B\u0E49\u0E16\u0E36\u0E07\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32" }
};
var BK = {
  hq: { n: "\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32", w: 5, h: 5, hp: 2800, cost: [600, 600], t: 600, si: 44, d1: "\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E02\u0E2D\u0E07\u0E04\u0E48\u0E32\u0E22 \u0E40\u0E2A\u0E35\u0E22\u0E41\u0E25\u0E49\u0E27\u0E41\u0E1E\u0E49" },
  yung: { n: "\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27", w: 3, h: 3, hp: 620, cost: [0, 70], t: 110, si: 20, max: 8, d1: "\u0E44\u0E14\u0E49\u0E02\u0E49\u0E32\u0E27\u0E40\u0E1E\u0E34\u0E48\u0E21 \u0E41\u0E25\u0E30\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E17\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 9 \u0E04\u0E19" },
  fuek: { n: "\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23", w: 4, h: 4, hp: 950, cost: [0, 110], t: 150, si: 24, tr: ["dab", "hok", "tha", "mo"], d1: "\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E23\u0E32\u0E1A \u0E1E\u0E25\u0E18\u0E19\u0E39 \u0E41\u0E25\u0E30\u0E2B\u0E21\u0E2D\u0E2B\u0E25\u0E27\u0E07" },
  pom: { n: "\u0E1B\u0E49\u0E2D\u0E21\u0E1B\u0E37\u0E19", w: 2, h: 2, hp: 1050, cost: [20, 140], t: 170, si: 36, d: 40, cd: 30, r: 33, spl: 2, vs: { B: 0.5 }, max: 8, d1: "\u0E22\u0E34\u0E07\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E17\u0E35\u0E48\u0E40\u0E02\u0E49\u0E32\u0E43\u0E01\u0E25\u0E49\u0E40\u0E2D\u0E07" },
  pha: { n: "\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E0A\u0E49\u0E32\u0E07", w: 5, h: 4, hp: 1200, cost: [60, 180], t: 220, si: 24, tr: ["ma", "chang"], lv: 2, d1: "\u0E1D\u0E36\u0E01\u0E21\u0E49\u0E32\u0E40\u0E23\u0E47\u0E27\u0E41\u0E25\u0E30\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01" },
  uthu: { n: "\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D", w: 4, h: 4, hp: 1e3, cost: [20, 170], t: 200, si: 26, tr: ["ruea"], lv: 2, wat: 1, d1: "\u0E15\u0E48\u0E2D\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A \u0E15\u0E49\u0E2D\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33" },
  lo: { n: "\u0E42\u0E23\u0E07\u0E2B\u0E25\u0E48\u0E2D\u0E1B\u0E37\u0E19", w: 4, h: 3, hp: 900, cost: [60, 220], t: 240, si: 22, tr: ["puen"], lv: 3, d1: "\u0E2B\u0E25\u0E48\u0E2D\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48" }
};
var UPG = [null, null, [150, 180, 300], [260, 320, 450]];
var PT = { na: { n: "\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32", g: [56, 0] }, mai: { n: "\u0E25\u0E32\u0E19\u0E44\u0E21\u0E49", g: [0, 56] }, tha: { n: "\u0E17\u0E48\u0E32\u0E19\u0E49\u0E33", g: [40, 40] } };
var SEA = [["dry", 2100], ["rise", 300], ["flood", 1050], ["fall", 300]];
var WLV = 6;
var WHI = 1.72;
var AIL = [{ n: "\u0E2B\u0E31\u0E14\u0E40\u0E25\u0E48\u0E19", inc: 0.62, ev: 60, w: [8, 14], mx: 26, gr: 0.5 }, { n: "\u0E1B\u0E01\u0E15\u0E34", inc: 0.9, ev: 32, w: [12, 24], mx: 46, gr: 0.75 }, { n: "\u0E02\u0E38\u0E19\u0E28\u0E36\u0E01", inc: 1.15, ev: 18, w: [16, 36], mx: 70, gr: 1 }];
var ukI = Object.keys(UK);
var bkI = Object.keys(BK);
var DX = [1, 1, 0, -1, -1, -1, 0, 1];
var DZ = [0, 1, 1, 1, 0, -1, -1, -1];
var cellOf = (x, z) => cl2(Math.floor((z + HALF) / CELL), 0, N - 1) * N + cl2(Math.floor((x + HALF) / CELL), 0, N - 1);
var cx = (c) => (c % N + 0.5) * CELL - HALF;
var cz = (c) => (Math.floor(c / N) + 0.5) * CELL - HALF;
var Sim = class {
  constructor(o) {
    this.o = o;
    this.M = makeMap(o.map);
    this.t = 0;
    this.rs = o.seed | 0 || 1;
    this.id = 1;
    this.U = [];
    this.B = [];
    this.S = [];
    this.ev = [];
    this.over = null;
    this.ver = 1;
    this.P = o.players.map((p, i) => ({ i, n: p.n, tm: p.tm, ai: p.ai == null ? -1 : p.ai, nat: p.nat ? 1 : 0, col: p.col, r: p.r == null ? 260 : p.r, w: p.w == null ? 260 : p.w, lv: p.lv || 1, up: 0, out: 0, ret: 0, kil: 0, mk: 0, A: {} }));
    this.pts = this.M.pts.map((p, i) => ({ i, x: p[0], z: p[1], k: p[2], o: -1, by: -1, pg: 0 }));
    this.sea = 0;
    this.st = 0;
    this.wl = 0;
    this.bl = new Uint8Array(N * N);
    this.init();
    if (o.setup) o.setup(this);
    else this.P.forEach((p, i) => {
      const b = this.M.bases[o.players[i].base == null ? i : o.players[i].base];
      this.camp(p.i, b.x, b.z);
    });
    this.vis();
  }
  init() {
    const T2 = this.M;
    this.F = /* @__PURE__ */ new Map();
    this.byId = /* @__PURE__ */ new Map();
    for (const u of this.U) this.byId.set(u.id, u);
    for (const b of this.B) this.byId.set(b.id, b);
    this.teams = [...new Set(this.P.map((p) => p.tm))].sort((a, b) => a - b);
    this.V = {};
    for (const t of this.teams) this.V[t] = new Uint8Array(VN * VN).fill(1);
    this.pass = [new Uint8Array(N * N), new Uint8Array(N * N), new Uint8Array(N * N)];
    this.reblock();
  }
  rnd() {
    let a = this.rs = this.rs + 1831565813 | 0, t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  get W() {
    return this.wl / WLV * WHI;
  }
  /* ค่าเดินทางต่อช่อง: 0 คือผ่านไม่ได้ */
  reblock() {
    this.ver++;
    this.F.clear();
    this.bl.fill(0);
    for (const b of this.B) {
      for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) this.bl[(b.cz + j) * N + b.cx + i] = 1;
    }
    const M = this.M, W2 = this.W;
    for (let c = 0; c < N * N; c++) {
      const st = M.blk[c] || this.bl[c], d = W2 - M.cell[c], g = M.brg[c];
      this.pass[0][c] = st ? 0 : g ? 1 : d < 0.5 ? 1 : d < 1.5 && !M.rvc[c] ? 6 : d < 0.55 ? 2 : 0;
      this.pass[1][c] = st ? 0 : g ? 1 : d < 0.4 ? 1 : d < 1.75 ? 2 : 0;
      this.pass[2][c] = st ? 0 : d > 0.8 || g ? 1 : M.cell[c] < 1.35 && !st ? 60 : 0;
    }
  }
  near(m, c, mx = 26, wet) {
    const P = this.pass[m], ok = (q) => P[q] && (m !== 2 || P[q] === 1);
    if (ok(c)) return c;
    const x = c % N, z = Math.floor(c / N);
    let b = -1, bd = 1e9;
    for (let r = 1; r < mx; r++) {
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        if (Math.abs(i) !== r && Math.abs(j) !== r) continue;
        const a = x + i, e = z + j;
        if (a < 0 || e < 0 || a >= N || e >= N) continue;
        const q = e * N + a;
        if (ok(q) && i * i + j * j < bd) {
          bd = i * i + j * j;
          b = q;
        }
      }
      if (b >= 0 && r * r >= bd * 0.5) return b;
    }
    return b;
  }
  /* สนามทิศทาง: คำนวณครั้งเดียวต่อจุดหมาย ทหารทั้งกองใช้ร่วมกัน */
  field(m, dst) {
    const key = m * N * N + dst;
    let f = this.F.get(key);
    if (f) return f;
    if (this.F.size > 90) this.F.delete(this.F.keys().next().value);
    const P = this.pass[m], D = new Int32Array(N * N).fill(1 << 29);
    f = new Uint8Array(N * N).fill(255);
    const K = 512, bk = Array.from({ length: K }, () => []);
    let cnt = 1, cur = 0;
    D[dst] = 0;
    bk[0].push(dst);
    f[dst] = 8;
    while (cnt > 0) {
      const L = bk[cur % K];
      if (!L.length) {
        cur++;
        continue;
      }
      const c = L.pop();
      cnt--;
      if (D[c] !== cur) continue;
      const x = c % N, z = (c - x) / N;
      for (let k = 0; k < 8; k++) {
        const a = x + DX[k], e = z + DZ[k];
        if (a < 0 || e < 0 || a >= N || e >= N) continue;
        const q = e * N + a, pc = P[q];
        if (!pc) continue;
        if (k & 1 && (!P[z * N + a] || !P[e * N + x])) continue;
        const nd = cur + (k & 1 ? 7 : 5) * Math.min(pc, 60);
        if (nd < D[q]) {
          D[q] = nd;
          f[q] = (k + 4) % 8;
          bk[nd % K].push(q);
          cnt++;
        }
      }
    }
    this.F.set(key, f);
    return f;
  }
  clear(m, ax, az, bx, bz) {
    const dx = bx - ax, dz = bz - az, L = sq(dx * dx + dz * dz), n = Math.ceil(L / 1.5), P = this.pass[m], p0 = P[cellOf(ax, az)] || 9;
    for (let i = 1; i <= n; i++) {
      const v = P[cellOf(ax + dx * i / n, az + dz * i / n)];
      if (!v || v > p0 + 1) return false;
    }
    return true;
  }
  camp(o, x, z) {
    const b = this.build(o, "hq", Math.floor((x + HALF) / CELL) - 2, Math.floor((z + HALF) / CELL) - 2, 1);
    const s = x < 0 ? 1 : -1;
    for (let i = 0; i < 4; i++) this.unit(o, "dab", x + s * (10 + i * 2), z + 9);
    for (let i = 0; i < 2; i++) this.unit(o, "tha", x + s * (11 + i * 3), z + 12);
    return b;
  }
  unit(o, k, x, z) {
    const K = UK[k], c = this.near(K.m, cellOf(x, z));
    if (this.pass[K.m][cellOf(x, z)] !== 1 && c >= 0) {
      x = cx(c);
      z = cz(c);
    }
    const u = { id: this.id++, o, k, x, z, hx: 0, hz: 1, hp: K.hp, cd: 0, or: "", tx: x, tz: z, gx: x, gz: z, tg: 0, ax: x, az: z, mv: 0, at: 0, stk: 0, hold: 0 };
    this.U.push(u);
    this.byId.set(u.id, u);
    return u;
  }
  build(o, k, cxx, czz, done) {
    const K = BK[k], b = { id: this.id++, o, k, bld: 1, cx: cxx, cz: czz, w: K.w, h: K.h, x: (cxx + K.w / 2) * CELL - HALF, z: (czz + K.h / 2) * CELL - HALF, hp: done ? K.hp : K.hp * 0.1, pg: done ? K.t : 0, q: [], qt: 0, rx: null, rz: null, cd: 0, tg: 0, hit: -99 };
    this.B.push(b);
    this.byId.set(b.id, b);
    this.reblock();
    for (const u of this.U) if (!this.pass[UK[u.k].m][cellOf(u.x, u.z)]) {
      const c = this.near(UK[u.k].m, cellOf(u.x, u.z));
      if (c >= 0) {
        u.x = cx(c);
        u.z = cz(c);
      }
    }
    return b;
  }
  done(b) {
    return b.pg >= BK[b.k].t;
  }
  pop(o) {
    let n = 0;
    for (const u of this.U) if (u.o === o) n += UK[u.k].pop;
    for (const b of this.B) if (b.o === o) for (const q of b.q) n += UK[q].pop;
    return n;
  }
  cap(o) {
    let n = 20;
    for (const b of this.B) if (b.o === o && b.k === "yung" && this.done(b)) n += 9;
    return Math.min(80, n);
  }
  inc(o) {
    let r = 112, w = 80;
    for (const b of this.B) if (b.o === o && b.k === "yung" && this.done(b)) r += 22;
    for (const p of this.pts) if (p.o === o) {
      r += PT[p.k].g[0];
      w += PT[p.k].g[1];
    }
    const a = this.P[o].ai;
    const m = a >= 0 ? AIL[a].inc : 1;
    return [r * m, w * m];
  }
  cnt(o, k) {
    let n = 0;
    for (const b of this.B) if (b.o === o && b.k === k) n++;
    return n;
  }
  can(o, k, x, z) {
    const K = BK[k], p = this.P[o], M = this.M;
    if (!K || !p || k === "hq" && this.cnt(o, "hq")) return "\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49";
    if ((K.lv || 1) > p.lv) return "\u0E15\u0E49\u0E2D\u0E07\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E01\u0E48\u0E2D\u0E19";
    if (K.max && this.cnt(o, k) >= K.max) return "\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E23\u0E1A\u0E08\u0E33\u0E19\u0E27\u0E19\u0E41\u0E25\u0E49\u0E27";
    if (p.r < K.cost[0]) return "\u0E02\u0E49\u0E32\u0E27\u0E44\u0E21\u0E48\u0E1E\u0E2D";
    if (p.w < K.cost[1]) return "\u0E44\u0E21\u0E49\u0E44\u0E21\u0E48\u0E1E\u0E2D";
    if (x < 3 || z < 3 || x + K.w > N - 3 || z + K.h > N - 3) return "\u0E43\u0E01\u0E25\u0E49\u0E02\u0E2D\u0E1A\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B";
    const px = (x + K.w / 2) * CELL - HALF, pz = (z + K.h / 2) * CELL - HALF;
    let nr = 0;
    for (const b of this.B) if (b.o === o && this.done(b)) {
      const dx = b.x - px, dz = b.z - pz;
      if (dx * dx + dz * dz < (b.k === "hq" ? 3600 : 1300)) nr = 1;
    }
    if (!nr) return "\u0E44\u0E01\u0E25\u0E04\u0E48\u0E32\u0E22\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B";
    let wat = 0;
    for (let j = -1; j <= K.h; j++) for (let i = -1; i <= K.w; i++) {
      const c = (z + j) * N + x + i, inn = i >= 0 && j >= 0 && i < K.w && j < K.h;
      if (this.bl[c]) return "\u0E15\u0E34\u0E14\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E2D\u0E37\u0E48\u0E19";
      if (inn && (M.blk[c] || M.brg[c] || M.rvc[c])) return "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E19\u0E35\u0E49\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49";
      if (inn && M.cell[c] < 0.5) return "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E15\u0E48\u0E33\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B";
    }
    for (const q of this.pts) {
      const dx = q.x - px, dz = q.z - pz;
      if (dx * dx + dz * dz < 100) return "\u0E43\u0E01\u0E25\u0E49\u0E18\u0E07\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B";
    }
    for (const u of this.U) if (u.o !== o) {
      const dx = u.x - px, dz = u.z - pz;
      if (dx * dx + dz * dz < 60 && this.P[u.o].tm !== p.tm) return "\u0E21\u0E35\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49";
    }
    if (K.wat) {
      for (let j = -4; j < K.h + 4; j++) for (let i = -4; i < K.w + 4; i++) {
        const a = x + i, e = z + j;
        if (a >= 0 && e >= 0 && a < N && e < N && M.rvc[e * N + a] && M.cell[e * N + a] < -1) wat++;
      }
      if (wat < 6) return "\u0E15\u0E49\u0E2D\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33";
    }
    return "";
  }
  /* คำสั่งจากผู้เล่น ตรวจทุกค่าก่อนใช้ */
  cmd(o, c) {
    const p = this.P[o];
    if (!p || p.out || this.over || !c) return;
    const num = (v) => typeof v === "number" && isFinite(v), us = () => Array.isArray(c.u) ? c.u.slice(0, 120).map((i) => this.byId.get(i)).filter((u) => u && !u.bld && u.o === o) : [], bb = () => {
      const b = this.byId.get(c.b);
      return b && b.bld && b.o === o ? b : null;
    };
    if (c.t === "mv" && num(c.x) && num(c.z)) this.move(us(), cl2(c.x, -HALF + 8, HALF - 8), cl2(c.z, -HALF + 8, HALF - 8), c.a ? 1 : 0);
    else if (c.t === "at") {
      const g = this.byId.get(c.g);
      if (g && this.P[g.o].tm !== p.tm) for (const u of us()) {
        if (!UK[u.k].d) continue;
        u.or = "at";
        u.tg = g.id;
        u.hold = 0;
      }
    } else if (c.t === "st") for (const u of us()) {
      u.or = "";
      u.tg = 0;
      u.ax = u.x;
      u.az = u.z;
      u.hold = c.h ? 1 : 0;
    }
    else if (c.t === "bd" && BK[c.k] && Number.isInteger(c.x) && Number.isInteger(c.z)) {
      if (!this.can(o, c.k, c.x, c.z)) {
        const K = BK[c.k];
        p.r -= K.cost[0];
        p.w -= K.cost[1];
        const b = this.build(o, c.k, c.x, c.z);
        this.ev.push({ e: "bst", id: b.id, o });
      }
    } else if (c.t === "tr" && UK[c.k]) {
      const b = bb(), K = UK[c.k];
      if (b && this.done(b) && BK[b.k].tr && BK[b.k].tr.includes(c.k) && (K.lv || 1) <= p.lv) for (let i = 0; i < cl2(c.n | 0, 1, 5); i++) {
        if (b.q.length >= 6 || p.r < K.cost[0] || p.w < K.cost[1] || this.pop(o) + K.pop > this.cap(o)) break;
        p.r -= K.cost[0];
        p.w -= K.cost[1];
        b.q.push(c.k);
      }
    } else if (c.t === "ca") {
      const b = bb();
      if (b && b.q.length) {
        const k = b.q.pop();
        p.r += UK[k].cost[0];
        p.w += UK[k].cost[1];
        if (!b.q.length) b.qt = 0;
      }
    } else if (c.t === "ra" && num(c.x) && num(c.z)) {
      const b = bb();
      if (b) {
        b.rx = cl2(c.x, -HALF + 8, HALF - 8);
        b.rz = cl2(c.z, -HALF + 8, HALF - 8);
      }
    } else if (c.t === "up") {
      const L = p.lv + 1, K = UPG[L];
      if (K && !p.up && p.r >= K[0] && p.w >= K[1] && this.cnt(o, "hq")) {
        p.r -= K[0];
        p.w -= K[1];
        p.up = K[2];
      }
    } else if (c.t === "fx") {
      const b = bb(), K = b && BK[b.k];
      if (b && this.done(b) && b.hp < K.hp && p.w >= 30 && !b.fx) {
        p.w -= 30;
        b.fx = 100;
      }
    } else if (c.t === "ex") {
      const f = c.k === "w" ? "w" : "r", g = f === "w" ? "r" : "w";
      if (p[f] >= 100) {
        p[f] -= 100;
        p[g] = Math.min(3e3, p[g] + 70);
      }
    } else if (c.t === "_ai") {
      p.ai = c.v;
    } else if (c.t === "gg") this.lose(o);
  }
  move(L, x, z, a) {
    if (!L.length) return;
    const by = [[], [], []];
    for (const u of L) by[UK[u.k].m].push(u);
    for (let m = 0; m < 3; m++) {
      const A = by[m];
      if (!A.length) continue;
      const c = this.near(m, cellOf(x, z), 40);
      if (c < 0) continue;
      const snap = this.pass[m][cellOf(x, z)] === 1, X = snap ? x : cx(c), Z = snap ? z : cz(c);
      let mx = 0, mz = 0, R2 = 0;
      for (const u of A) {
        mx += u.x;
        mz += u.z;
        R2 = Math.max(R2, UK[u.k].rad);
      }
      mx /= A.length;
      mz /= A.length;
      let dx = X - mx, dz = Z - mz, l = sq(dx * dx + dz * dz);
      if (l < 1) {
        dx = 0;
        dz = 1;
        l = 1;
      }
      dx /= l;
      dz /= l;
      const w = Math.max(1, Math.ceil(sq(A.length * 2.2))), sp = R2 * 2 + 0.9, rk = (u) => UK[u.k].r > 5 || u.k === "mo" ? 1 : 0;
      A.sort((p, q) => rk(p) - rk(q) || UK[q.k].hp - UK[p.k].hp || p.id - q.id);
      A.forEach((u, i) => {
        const row = Math.floor(i / w), n = Math.min(w, A.length - row * w), s = (i % w - (n - 1) / 2) * sp, b = -row * sp;
        let tx2 = X + dx * b - dz * s, tz = Z + dz * b + dx * s;
        if (this.pass[m][cellOf(tx2, tz)] !== 1 || !this.clear(m, X, Z, tx2, tz)) {
          tx2 = X;
          tz = Z;
        }
        u.or = a ? "am" : "mv";
        u.tx = tx2;
        u.tz = tz;
        u.gx = X;
        u.gz = Z;
        u.tg = 0;
        u.stk = 0;
        u.hold = 0;
      });
    }
  }
  lose(o) {
    const p = this.P[o];
    if (p.out) return;
    p.out = 1;
    for (const u of this.U) if (u.o === o && u.hp > 0) {
      u.hp = 0;
    }
    for (const b of this.B) if (b.o === o && b.hp > 0) b.hp = 0;
    this.ev.push({ e: "out", o });
    this.chk();
  }
  chk() {
    if (this.over || this.o.noWin) return;
    const L = [...new Set(this.P.filter((p) => !p.out).map((p) => p.tm))];
    if (L.length <= 1) this.over = { tm: L.length ? L[0] : -1, t: this.t };
  }
  foe(a, b) {
    return this.P[a].tm !== this.P[b].tm;
  }
  seen(tm, x, z) {
    return this.V[tm][cl2(Math.floor((z + HALF) / VC), 0, VN - 1) * VN + cl2(Math.floor((x + HALF) / VC), 0, VN - 1)] === 2;
  }
  vis() {
    for (const t of this.teams) {
      const V = this.V[t];
      for (let i = 0; i < V.length; i++) if (V[i] === 2) V[i] = 1;
    }
    const mk = (tm, x, z, r) => {
      const V = this.V[tm], a = Math.floor((x + HALF) / VC), b = Math.floor((z + HALF) / VC), n = Math.ceil(r / VC), r22 = (r / VC + 0.4) * (r / VC + 0.4);
      for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
        if (i * i + j * j > r22) continue;
        const p = a + i, q = b + j;
        if (p >= 0 && q >= 0 && p < VN && q < VN) V[q * VN + p] = 2;
      }
    };
    for (const u of this.U) mk(this.P[u.o].tm, u.x, u.z, UK[u.k].si);
    for (const b of this.B) mk(this.P[b.o].tm, b.x, b.z, BK[b.k].si);
    for (const p of this.pts) if (p.o >= 0) mk(this.P[p.o].tm, p.x, p.z, 20);
  }
  grid() {
    const G2 = this.G = /* @__PURE__ */ new Map();
    for (const u of this.U) {
      const k = Math.floor((u.z + HALF) / 8) * 64 + Math.floor((u.x + HALF) / 8);
      let L = G2.get(k);
      if (!L) G2.set(k, L = []);
      L.push(u);
    }
  }
  around(x, z, r, f) {
    const a = Math.floor((x - r + HALF) / 8), b = Math.floor((x + r + HALF) / 8), c = Math.floor((z - r + HALF) / 8), d = Math.floor((z + r + HALF) / 8);
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) {
      const L = this.G.get(j * 64 + i);
      if (L) for (const u of L) f(u);
    }
  }
  dist(u, g) {
    if (!g.bld) {
      const dx2 = g.x - u.x, dz2 = g.z - u.z;
      return sq(dx2 * dx2 + dz2 * dz2) - UK[g.k].rad * 0.7;
    }
    const hw = g.w * CELL / 2, hh = g.h * CELL / 2, dx = Math.max(0, Math.abs(u.x - g.x) - hw), dz = Math.max(0, Math.abs(u.z - g.z) - hh);
    return sq(dx * dx + dz * dz);
  }
  pick(u, K, rg) {
    const tm = this.P[u.o].tm;
    let b = null, bs = 1e9;
    const ml = K.r < 5;
    this.around(u.x, u.z, rg, (e) => {
      if (e.hp <= 0 || !this.foe(u.o, e.o)) return;
      if (ml && e.k === "ruea" && K.m !== 1) return;
      const d = this.dist(u, e);
      if (d > rg || K.mn && d < K.mn) return;
      if (d > K.si && !this.seen(tm, e.x, e.z)) return;
      const s = d - (K.vs[UK[e.k].c] || 1) * 4 - (e.k === "mo" ? 3 : 0);
      if (s < bs) {
        bs = s;
        b = e;
      }
    });
    if (!b) for (const e of this.B) {
      if (e.hp <= 0 || !this.foe(u.o, e.o)) continue;
      const d = this.dist(u, e);
      if (d > rg || K.mn && d < K.mn) continue;
      const s = d + (e.k === "pom" ? -8 : 0);
      if (s < bs) {
        bs = s;
        b = e;
      }
    }
    return b;
  }
  hurt(g, d, by, c0) {
    if (g.hp <= 0) return;
    const V = c0.vs[g.bld ? "B" : UK[g.k].c] || 1;
    let q = d * V;
    if (g.bld && !this.done(g)) q *= 1.3;
    if (g.bld && this.t > 12e3) q *= Math.min(4, 1 + (this.t - 12e3) / 4e3);
    g.hp -= q;
    if (g.bld) {
      if (this.t - g.hit > 100) this.ev.push({ e: "atk", o: g.o, x: g.x, z: g.z });
      g.hit = this.t;
    } else {
      g.ls = this.t;
      if (!g.tg && !g.or && by && UK[g.k].d && this.foe(g.o, by.o)) g.tg = by.id;
    }
    if (g.hp <= 0 && by) {
      this.P[by.o].kil++;
    }
  }
  fire(u, g, K) {
    this.ev.push({ e: "sh", a: u.id, k: u.k, x: u.x, z: u.z, gx: g.x, gz: g.z, g: g.id });
    if (!K.ar && !u.bld) {
      if (K.spl) {
        this.splash(g.x, g.z, K, u, g);
      } else this.hurt(g, K.d, u, K);
      return;
    }
    const d = this.dist(u, g), v = K.ar === "arw" ? 34 : 42;
    this.S.push({ t: this.t + Math.max(1, Math.round(d / v * 10)), x: g.x, z: g.z, g: g.id, o: u.o, by: u.id, k: u.k, b: u.bld ? 1 : 0 });
  }
  splash(x, z, K, by, g) {
    if (g) this.hurt(g, K.d, by, K);
    const r = K.spl;
    this.around(x, z, r + 3, (e) => {
      if (e === g || e.hp <= 0 || !this.foe(by.o, e.o)) return;
      const dx = e.x - x, dz = e.z - z;
      if (dx * dx + dz * dz < (r + UK[e.k].rad) * (r + UK[e.k].rad)) this.hurt(e, K.d * 0.5, by, K);
    });
  }
  step(cmds) {
    this.ev = [];
    if (cmds) for (const c of cmds) this.cmd(c.o, c.c);
    if (this.over) {
      this.t++;
      return;
    }
    const t = ++this.t;
    if (!this.o.noSea) {
      const S = this.o.sea || SEA;
      this.st++;
      if (this.sea === 0 && this.st === S[0][1] - 300) this.ev.push({ e: "say", m: "\u0E19\u0E49\u0E33\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E33\u0E25\u0E31\u0E07\u0E21\u0E32 \u0E2D\u0E35\u0E01 30 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E19\u0E49\u0E33\u0E08\u0E30\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07" });
      if (this.sea === 2 && this.st === S[2][1] - 200) this.ev.push({ e: "say", m: "\u0E19\u0E49\u0E33\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30\u0E25\u0E14 \u0E1E\u0E32\u0E40\u0E23\u0E37\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33" });
      const w0 = this.wl;
      if (this.sea === 1) this.wl = Math.min(WLV, Math.floor(this.st / S[1][1] * (WLV + 1)));
      if (this.sea === 3) this.wl = Math.max(0, WLV - Math.floor(this.st / S[3][1] * (WLV + 1)));
      if (this.st >= S[this.sea][1]) {
        this.st = 0;
        this.sea = (this.sea + 1) % 4;
        if (this.sea === 2) this.wl = WLV;
        if (this.sea === 0) this.wl = 0;
        this.ev.push({ e: "sea", s: S[this.sea][0] });
      }
      if (this.wl !== w0) {
        this.reblock();
        for (const u of this.U) {
          const m = UK[u.k].m;
          if (!this.pass[m][cellOf(u.x, u.z)]) {
            const c = this.near(m, cellOf(u.x, u.z));
            if (c >= 0) {
              u.x = cx(c);
              u.z = cz(c);
            }
          }
          if (m === 2 && this.pass[2][cellOf(u.x, u.z)] > 1) {
            const c = this.near(2, cellOf(u.x, u.z), 40);
            if (c >= 0) {
              u.or = "mv";
              u.tx = u.gx = cx(c);
              u.tz = u.gz = cz(c);
              u.tg = 0;
            }
          }
        }
      }
    }
    if (t % 10 === 0) {
      for (const p of this.P) if (!p.out) {
        const [r, w] = this.inc(p.i);
        p.r = Math.min(3e3, p.r + r / 60);
        p.w = Math.min(3e3, p.w + w / 60);
      }
    }
    for (const p of this.P) if (p.up && --p.up === 0) {
      p.lv++;
      this.ev.push({ e: "lv", o: p.i, l: p.lv });
    }
    this.grid();
    for (const b of this.B) {
      const K = BK[b.k];
      if (b.pg < K.t) {
        b.pg++;
        b.hp = Math.min(K.hp, b.hp + K.hp * 0.9 / K.t);
        if (b.pg >= K.t) this.ev.push({ e: "bok", id: b.id, o: b.o, k: b.k });
        continue;
      }
      if (b.fx) {
        b.fx--;
        b.hp = Math.min(K.hp, b.hp + K.hp * 3e-3);
      }
      if (b.q.length) {
        if (++b.qt >= UK[b.q[0]].t) {
          const k = b.q.shift();
          b.qt = 0;
          const s = b.z < 0 ? 1 : -1, u = this.unit(b.o, k, b.x, b.z + s * (b.h * CELL / 2 + 1.6));
          u.ax = u.x;
          u.az = u.z;
          this.P[b.o].mk++;
          if (b.rx != null) this.move([u], b.rx, b.rz, 1);
          this.ev.push({ e: "uok", id: u.id, o: b.o, k });
        }
      }
      if (K.d) {
        if (b.cd > 0) b.cd--;
        else if ((t + b.id) % 3 === 0) {
          const g = this.pick(b, { ...K, si: K.si }, K.r);
          if (g) {
            b.tg = g.id;
            b.cd = K.cd;
            this.fire(b, g, K);
          }
        }
      }
    }
    this.grid();
    const U = this.U;
    for (const u of U) this.think(u, t);
    this.push();
    if (this.S.length) {
      const L = [];
      for (const s of this.S) {
        if (s.t > t) {
          L.push(s);
          continue;
        }
        const K = s.b ? BK[s.k] : UK[s.k], g = this.byId.get(s.g), by = this.byId.get(s.by) || { o: s.o, id: 0 };
        if (K.spl) {
          this.ev.push({ e: "bm", x: s.x, z: s.z, r: K.spl });
          let h = null;
          if (g && g.hp > 0) {
            const dx = g.x - s.x, dz = g.z - s.z;
            if (g.bld || dx * dx + dz * dz < 16) h = g;
          }
          this.splash(s.x, s.z, K, by, h);
        } else if (g && g.hp > 0) this.hurt(g, K.d, by, K);
      }
      this.S = L;
    }
    let d = 0;
    for (const u of U) if (u.hp <= 0) {
      d = 1;
      this.byId.delete(u.id);
      this.P[u.o].ret++;
      this.ev.push({ e: "ret", id: u.id, o: u.o, k: u.k, x: u.x, z: u.z });
    }
    if (d) this.U = U.filter((u) => u.hp > 0);
    d = 0;
    let hq = [];
    for (const b of this.B) if (b.hp <= 0) {
      d = 1;
      this.byId.delete(b.id);
      this.ev.push({ e: "bko", id: b.id, o: b.o, k: b.k, x: b.x, z: b.z });
      if (b.k === "hq") hq.push(b.o);
    }
    if (d) {
      this.B = this.B.filter((b) => b.hp > 0);
      this.reblock();
      for (const o of hq) if (!this.cnt(o, "hq") && !this.o.keepHq) this.lose(o);
    }
    if (t % 5 === 0) {
      this.points();
      this.vis();
    }
    for (const p of this.P) if (p.ai >= 0 && !p.out && !p.nat && (t + p.i * 7) % AIL[p.ai].ev === 0) this.brain(p);
    if (this.o.tick) this.o.tick(this);
  }
  think(u, t) {
    const K = UK[u.k];
    if (u.cd > 0) u.cd--;
    if (u.at > 0) u.at--;
    u.mv = 0;
    if (u.k === "mo") {
      let b = null, bs = 0;
      if ((t + u.id) % 5 === 0 || u.tg) {
        this.around(u.x, u.z, 14, (e) => {
          if (this.foe(u.o, e.o) || e === u || e.k === "ruea" || e.hp <= 0) return;
          const l = 1 - e.hp / UK[e.k].hp, dx = e.x - u.x, dz = e.z - u.z;
          if (l > bs && dx * dx + dz * dz < 196) {
            bs = l;
            b = e;
          }
        });
        u.tg = b ? b.id : 0;
        if (b && u.or !== "mv") {
          const dd = this.dist(u, b);
          if (dd < K.r) {
            u.at = 6;
            if (t % 5 === 0) {
              b.hp = Math.min(UK[b.k].hp, b.hp + UK[b.k].hp * 0.022 + 3);
              this.ev.push({ e: "hl", id: b.id });
            }
            this.face(u, b.x - u.x, b.z - u.z);
            if (!u.or) return;
          } else if (!u.or) {
            this.go(u, K, b.x, b.z);
            return;
          }
        }
      }
    }
    let g = u.tg ? this.byId.get(u.tg) : null;
    if (g && (g.hp <= 0 || u.k === "mo" || !this.foe(u.o, g.o))) g = null;
    if (!g && u.tg && u.k !== "mo") {
      u.tg = 0;
      if (u.or === "at") {
        u.or = "";
        u.ax = u.x;
        u.az = u.z;
      }
    }
    if (u.or !== "mv" && K.d && (t + u.id) % 4 === 0 && (!g || u.or !== "at" && (g.bld || this.dist(u, g) > K.r + 2))) {
      const n = this.pick(u, K, Math.max(K.r + 2, u.hold ? K.r : K.si * 0.72));
      if (n && (!g || n !== g)) {
        u.tg = n.id;
        g = n;
      }
    }
    if (g && u.or !== "mv") {
      const d = this.dist(u, g), wet = K.m === 0 && this.pass[0][cellOf(u.x, u.z)] > 1;
      if (d <= K.r && !(K.mn && d < K.mn)) {
        this.face(u, g.x - u.x, g.z - u.z);
        if (u.cd <= 0) {
          u.cd = wet ? Math.round(K.cd * 1.6) : K.cd;
          u.at = Math.min(8, K.cd);
          this.fire(u, g, K);
        }
        return;
      }
      if (u.hold) {
        u.tg = 0;
        return;
      }
      const ax = u.x - u.ax, az = u.z - u.az;
      if (!u.or && ax * ax + az * az > 900) {
        u.tg = 0;
        u.or = "mv";
        u.tx = u.gx = u.ax;
        u.tz = u.gz = u.az;
        return;
      }
      if (u.or !== "at" && d > K.si * 1.3) {
        u.tg = 0;
      } else {
        if (K.mn && d < K.mn) {
          this.go(u, K, u.x * 2 - g.x, u.z * 2 - g.z);
          return;
        }
        if (!this.go(u, K, g.x, g.z, g) && u.or !== "at") u.tg = 0;
        return;
      }
    }
    if (u.or === "am" || u.or === "mv") {
      const dx = u.tx - u.x, dz = u.tz - u.z, d = dx * dx + dz * dz;
      if (d < (u.stk > 12 ? 30 : 0.8) || u.stk > 45) {
        u.or = "";
        u.ax = u.x;
        u.az = u.z;
        u.stk = 0;
        return;
      }
      if (!this.go(u, K, u.tx, u.tz)) {
        u.or = "";
        u.ax = u.x;
        u.az = u.z;
      }
    }
  }
  face(u, x, z) {
    const l = sq(x * x + z * z);
    if (l > 1e-3) {
      u.hx = x / l;
      u.hz = z / l;
    }
  }
  go(u, K, x, z, g) {
    const m = K.m, P = this.pass[m], c = cellOf(u.x, u.z);
    let dx = x - u.x, dz = z - u.z, l = sq(dx * dx + dz * dz);
    if (l < 0.05) return true;
    if (!(l < 26 && this.clear(m, u.x, u.z, x, z))) {
      let dst = cellOf(g || l < 20 ? x : u.gx, g || l < 20 ? z : u.gz);
      if (!P[dst] || m === 2 && P[dst] > 1) {
        dst = this.near(m, dst, g ? 14 : 30);
        if (dst < 0) return false;
      }
      const f = this.field(m, dst);
      let q = c, k = f[q];
      if (k === 255) {
        const e = this.near(m, c, 8);
        if (e < 0 || f[e] === 255) return false;
        dx = cx(e) - u.x;
        dz = cz(e) - u.z;
      } else {
        for (let i = 0; i < 3 && k < 8; i++) {
          const n = q + DX[k] + DZ[k] * N;
          if (i && !this.clear(m, u.x, u.z, cx(n), cz(n))) break;
          q = n;
          k = f[q];
        }
        if (q === c) {
          if (g) return true;
          dx = x - u.x;
          dz = z - u.z;
        } else {
          dx = cx(q) - u.x;
          dz = cz(q) - u.z;
        }
      }
      l = sq(dx * dx + dz * dz) || 1;
    }
    const ter = P[c] || 1, sp = K.sp * (m === 0 ? ter > 1 ? 0.38 : this.M.road[Math.floor(c / N) * this.M.V + c % N] > 0.5 ? 1.15 : 1 : m === 1 ? ter > 1 ? 0.8 : 1 : ter > 1 ? 0.3 : 1) * DT, s = Math.min(sp, l), ox = u.x, oz = u.z;
    dx /= l;
    dz /= l;
    const tn = m === 2 || K.c === "e" ? 0.18 : 0.45;
    let hx = u.hx + (dx - u.hx) * tn, hz = u.hz + (dz - u.hz) * tn;
    if (dx * u.hx + dz * u.hz < -0.9) {
      hx += dz * 0.3;
      hz -= dx * 0.3;
    }
    this.face(u, hx, hz);
    const vx = m === 2 ? u.hx * (0.35 + 0.65 * Math.max(0, dx * u.hx + dz * u.hz)) : dx, vz = m === 2 ? u.hz * (0.35 + 0.65 * Math.max(0, dx * u.hx + dz * u.hz)) : dz;
    this.slide(u, m, vx * s, vz * s);
    const mx = u.x - ox, mz = u.z - oz;
    u.mv = 1;
    if (mx * mx + mz * mz < sp * sp * 0.08) u.stk++;
    else if (u.stk > 0) u.stk--;
    return true;
  }
  slide(u, m, dx, dz) {
    const P = this.pass[m];
    if (P[cellOf(u.x + dx, u.z + dz)]) {
      u.x += dx;
      u.z += dz;
    } else if (P[cellOf(u.x + dx, u.z)]) u.x += dx;
    else if (P[cellOf(u.x, u.z + dz)]) u.z += dz;
  }
  push() {
    for (const u of this.U) {
      const K = UK[u.k];
      let px = 0, pz = 0;
      this.around(u.x, u.z, K.rad + 2.6, (e) => {
        if (e === u || e.hp <= 0) return;
        const E = UK[e.k];
        if (K.m === 2 !== (E.m === 2)) return;
        let dx = u.x - e.x, dz = u.z - e.z, r = K.rad + E.rad, d = dx * dx + dz * dz;
        if (d >= r * r) return;
        d = sq(d);
        if (d < 0.01) {
          dx = u.id > e.id ? 0.1 : -0.1;
          dz = 0.05;
          d = 0.11;
        }
        const w = (r - d) * (E.rad / (K.rad + E.rad)) * (u.mv || !e.mv ? 1 : 0.35);
        px += dx / d * w;
        pz += dz / d * w;
      });
      if (px || pz) {
        const l = sq(px * px + pz * pz), q = Math.min(0.42, l * 0.45) / l;
        this.slide(u, K.m, px * q, pz * q);
      }
    }
  }
  points() {
    for (const p of this.pts) {
      const T2 = {};
      this.around(p.x, p.z, 9, (u) => {
        const dx = u.x - p.x, dz = u.z - p.z;
        if (u.hp > 0 && dx * dx + dz * dz < 81 && UK[u.k].c !== "b") {
          const tm = this.P[u.o].tm;
          (T2[tm] = T2[tm] || { f: 0, o: u.o, n: 0 }).n++;
          if ("isah".includes(UK[u.k].c) && !T2[tm].f) {
            T2[tm].f = 1;
            T2[tm].o = u.o;
          }
        }
      });
      const k = Object.keys(T2);
      if (k.length === 1 && T2[k[0]].f) {
        const o = T2[k[0]].o;
        if (p.o >= 0 && !this.foe(p.o, o)) {
          p.pg = Math.min(100, p.pg + 8);
          p.by = p.o;
          continue;
        }
        if (p.by !== o && p.by >= 0 && p.pg > 0 && (p.by < 0 || this.foe(p.by, o))) {
          p.pg -= 12;
          if (p.pg <= 0) {
            p.pg = 0;
            if (p.o >= 0) this.ev.push({ e: "lost", o: p.o, p: p.i });
            p.o = -1;
            p.by = o;
          }
        } else {
          p.by = o;
          p.pg += 10;
          if (p.pg >= 100) {
            p.pg = 100;
            if (p.o !== o) {
              p.o = o;
              this.ev.push({ e: "cap", o, p: p.i });
            }
          }
        }
      } else if (!k.length && p.o < 0 && p.pg > 0) p.pg = Math.max(0, p.pg - 4);
      else if (!k.length && p.o >= 0 && p.pg < 100) p.pg = Math.min(100, p.pg + 4);
    }
  }
  /* คอมพิวเตอร์: วางแผนเป็นรอบ ใช้คำสั่งชุดเดียวกับผู้เล่น */
  brain(p) {
    const o = p.i, L = AIL[p.ai], A = p.A, hq = this.B.find((b) => b.o === o && b.k === "hq");
    if (!hq) return;
    const my = this.U.filter((u) => u.o === o), bl = this.B.filter((b) => b.o === o), n = (k) => bl.filter((b) => b.k === k).length, ok = (k) => bl.some((b) => b.k === k && this.done(b)), bg = bl.some((b) => !this.done(b)), pop = this.pop(o), cap = this.cap(o), T2 = this.t / 600;
    const want = [["fuek", 1], ["yung", 1], ["pom", p.ai ? 1 : 0], ["yung", 2], ["fuek", p.ai ? 2 : 1], ["yung", 3], ["pha", p.lv > 1 ? 1 : 0], ["pom", p.ai + 1], ["yung", 4], ["uthu", p.lv > 1 && p.ai && !A.nw ? 1 : 0], ["lo", p.lv > 2 ? 1 : 0], ["yung", 5 + p.ai], ["pha", p.ai > 1 && p.lv > 2 ? 2 : 1], ["pom", 2 + p.ai * 2]];
    if ((!bg || p.ai > 1 && p.w > 400) && !A.su) for (const [k, q] of want) {
      if (n(k) >= q) continue;
      const K = BK[k];
      if ((K.lv || 1) > p.lv) continue;
      if (p.r < K.cost[0] || p.w < K.cost[1]) {
        if (k !== "pom") A.sv = K.cost;
        break;
      }
      A.sv = 0;
      let done = 0;
      for (let i = 0; i < 26 && !done; i++) {
        const r = 6 + i * 0.55, ax = Math.round((this.rnd() * 2 - 1) * r), az = Math.round((this.rnd() * 2 - 1) * r), X = hq.cx + ax, Z = hq.cz + az;
        if (!this.can(o, k, X, Z)) {
          this.cmd(o, { t: "bd", k, x: X, z: Z });
          done = 1;
        }
      }
      if (!done && k === "uthu") {
        A.nw = (A.nt = (A.nt || 0) + 1) > 8 ? 1 : 0;
      }
      break;
    }
    A.su = 0;
    if (!p.up && p.lv < 3 && T2 > (p.lv === 1 ? [4.5, 2.6, 1.8][p.ai] : [11, 6.5, 4.6][p.ai]) && ok("fuek") && n("yung") > 1 && !(this.t - (A.df || -999) < 200)) {
      const K = UPG[p.lv + 1];
      if (p.r >= K[0] && p.w >= K[1]) this.cmd(o, { t: "up" });
      else A.su = 1;
    }
    if (p.r > p.w + 260) this.cmd(o, { t: "ex", k: "r" });
    else if (p.w > p.r + 260) this.cmd(o, { t: "ex", k: "w" });
    if (pop < Math.min(cap, L.mx) && !(A.su && pop > 9 && p.r < 900)) {
      let e = {};
      for (const u of this.U) if (this.foe(o, u.o) && this.seen(p.tm, u.x, u.z)) {
        const c = UK[u.k].c;
        e[c] = (e[c] || 0) + UK[u.k].pop;
      }
      const W2 = { dab: 3 + (e.s || 0), hok: 2 + (e.e || 0) * 1.4 + (e.h || 0), tha: 3 + (e.i || 0) * 0.5, mo: my.filter((u) => u.k === "mo").length < my.length / 9 ? 2 : 0, ma: 1.5 + (e.a || 0) * 0.6, chang: 3, puen: my.filter((u) => u.k === "puen").length < 3 ? 3 : 0, ruea: my.filter((u) => u.k === "ruea").length < (this.sea === 2 ? 4 : 2) ? 2 : 0 };
      const hold = A.sv && my.length > 5 ? A.sv.slice() : [0, 0], thr0 = this.t - (A.df || -999) < 80;
      for (const b of bl.slice().reverse()) {
        if (!BK[b.k].tr || !this.done(b) || b.q.length > 1) continue;
        const Q = BK[b.k].tr.filter((k2) => (UK[k2].lv || 1) <= p.lv);
        let k = b.nx;
        if (!k || thr0) {
          let s = 0;
          for (const k2 of Q) s += W2[k2];
          let r = this.rnd() * s;
          for (const q of Q) {
            r -= W2[q];
            if (r <= 0) {
              k = q;
              break;
            }
          }
        }
        if (!k) continue;
        const co = UK[k].cost;
        if (p.r - hold[0] >= co[0] && p.w - hold[1] >= co[1]) {
          b.nx = null;
          this.cmd(o, { t: "tr", b: b.id, k, n: 1 });
        } else {
          b.nx = k;
          if (co[0] + co[1] > 200 && my.length > 7 && !thr0) {
            hold[0] += co[0];
            hold[1] += co[1];
          }
        }
      }
    }
    const thr = [];
    for (const u of this.U) if (this.foe(o, u.o) && bl.some((b) => {
      const dx = b.x - u.x, dz = b.z - u.z;
      return dx * dx + dz * dz < 1500;
    })) thr.push(u);
    const land = my.filter((u) => u.k !== "ruea"), free = land.filter((u) => !u.or && !u.tg);
    if (thr.length) {
      const h = thr[0], D = land.filter((u) => u.or !== "at" && (u.x - hq.x) * (u.x - hq.x) + (u.z - hq.z) * (u.z - hq.z) < 8100);
      if (D.length) this.cmd(o, { t: "mv", u: D.map((u) => u.id), x: h.x, z: h.z, a: 1 });
      A.df = this.t;
    }
    const mine0 = this.pts.filter((q) => q.o === o).length, pt2 = this.pts.filter((q) => q.o < 0 || this.foe(o, q.o) && (mine0 < 3 || my.length > 8)).sort((a, b) => (a.x - hq.x) * (a.x - hq.x) + (a.z - hq.z) * (a.z - hq.z) - ((b.x - hq.x) * (b.x - hq.x) + (b.z - hq.z) * (b.z - hq.z)) || a.i - b.i), mine = mine0;
    if (pt2.length && mine < [2, 4, 6][p.ai] && !thr.length) {
      const q = pt2[0], S = free.filter((u) => "isah".includes(UK[u.k].c) && u.k !== "mo").sort((a, b) => (a.x - q.x) * (a.x - q.x) + (a.z - q.z) * (a.z - q.z) - ((b.x - q.x) * (b.x - q.x) + (b.z - q.z) * (b.z - q.z)) || a.id - b.id).slice(0, q.o < 0 ? 4 : 7);
      let ne = 0;
      for (const u of this.U) if (this.foe(o, u.o) && this.seen(p.tm, u.x, u.z) && (u.x - q.x) * (u.x - q.x) + (u.z - q.z) * (u.z - q.z) < 900) ne += UK[u.k].pop;
      if (S.length > (q.o < 0 ? 1 : 3) && S.length > ne && !my.some((u) => u.or === "am" && (u.gx - q.x) * (u.gx - q.x) + (u.gz - q.z) * (u.gz - q.z) < 40)) this.cmd(o, { t: "mv", u: S.map((u) => u.id), x: q.x, z: q.z, a: 1 });
    }
    const en = this.B.filter((b) => this.foe(o, b.o)), wv = Math.min(L.w[1], L.w[0] + (A.wv || 0) * 4);
    if (!en.length) return;
    if (A.atk) {
      const G2 = land.filter((u) => A.g && A.g.includes(u.id));
      if (G2.length < Math.max(2, A.n * 0.28)) {
        A.atk = 0;
        A.g = null;
        if (p.ai && G2.length) this.cmd(o, { t: "mv", u: G2.map((u) => u.id), x: hq.x, z: hq.z + (hq.z < 0 ? 14 : -14), a: 0 });
      } else {
        const g = en.find((b) => b.id === A.tb) || this.tgtB(o, hq, en);
        A.tb = g.id;
        const I = G2.filter((u) => !u.or && !u.tg);
        if (I.length) this.cmd(o, { t: "mv", u: I.map((u) => u.id), x: g.x, z: g.z, a: 1 });
      }
    } else if (!thr.length && T2 > [5, 2.4, 1.2][p.ai] && this.sea !== 1 && !(this.sea === 0 && this.st > (this.o.sea || SEA)[0][1] - 450)) {
      const G2 = land.filter((u) => u.or !== "at" && u.k !== "mo" || u.k === "mo");
      let v = 0;
      for (const u of G2) v += UK[u.k].pop;
      if (v >= wv && (this.sea !== 2 || G2.some((u) => u.k === "chang") || p.ai < 1)) {
        const g = this.tgtB(o, hq, en);
        A.atk = 1;
        A.tb = g.id;
        A.g = G2.map((u) => u.id);
        A.n = G2.length;
        A.wv = (A.wv || 0) + 1;
        this.cmd(o, { t: "mv", u: A.g, x: g.x, z: g.z, a: 1 });
        this.ev.push({ e: "wave", o, x: g.x, z: g.z });
      }
    }
    const bo = my.filter((u) => u.k === "ruea" && !u.or && !u.tg);
    if (bo.length > 1) {
      const g = this.tgtB(o, hq, en);
      this.cmd(o, { t: "mv", u: bo.map((u) => u.id), x: g.x + (this.rnd() - 0.5) * 30, z: g.z + (this.rnd() - 0.5) * 30, a: 1 });
    }
  }
  tgtB(o, hq, en) {
    let b = en[0], s = 1e18;
    for (const e of en) {
      const dx = e.x - hq.x, dz = e.z - hq.z, d = dx * dx + dz * dz + (e.k === "hq" ? 0 : 900) + (e.k === "pom" ? 3e3 : 0);
      if (d < s) {
        s = d;
        b = e;
      }
    }
    return b;
  }
  /* บันทึกสภาพทั้งเกม ใช้ตอนเข้าเล่นกลางคันหรือภาพไม่ตรงกัน */
  save() {
    const { t, rs, id, U, B, S, P, pts, sea, st, wl, over } = this, V = {};
    for (const k of this.teams) {
      let s = "";
      for (const v of this.V[k]) s += v;
      V[k] = s;
    }
    return JSON.parse(JSON.stringify({ t, rs, id, U, B, S, P, pts, sea, st, wl, over, V, X: this.X || null }));
  }
  load(s) {
    const { V, ...r } = JSON.parse(JSON.stringify(s));
    Object.assign(this, r);
    this.init();
    for (const k of this.teams) if (V[k]) for (let i = 0; i < VN * VN; i++) this.V[k][i] = +V[k][i];
    this.ev = [];
    return this;
  }
  hash() {
    let h = this.t | 0;
    const m = (v) => {
      h = Math.imul(h ^ (v * 1024 | 0), 16777619);
    };
    for (const u of this.U) {
      m(u.id);
      m(u.x);
      m(u.z);
      m(u.hp);
    }
    for (const b of this.B) {
      m(b.id);
      m(b.hp);
    }
    for (const p of this.P) {
      m(p.r);
      m(p.w);
    }
    m(this.rs / 4096);
    return h >>> 0;
  }
};

// src/modes.js
var EDGE = { n: [-26, -172], e: [172, 40], w: [-172, 16], s: [-42, 172], ne: [150, -96] };
var hqs = (s) => s.B.filter((b) => b.k === "hq" && s.P[b.o].tm === 0);
var sent = (s, o, w, ed) => {
  const [x, z] = EDGE[ed], L = [];
  let i = 0;
  for (const k in w) for (let n = 0; n < Math.round(w[k]); n++) {
    const u = s.unit(o, k, x + (i % 6 - 2.5) * 3, z + Math.floor(i / 6) * 3 * (z < 0 ? -1 : 1) * 0.6);
    L.push(u);
    i++;
  }
  const H2 = hqs(s);
  if (H2.length && L.length) {
    let g = H2[0], d = 1e18;
    for (const h of H2) {
      const q = (h.x - x) * (h.x - x) + (h.z - z) * (h.z - z);
      if (q < d) {
        d = q;
        g = h;
      }
    }
    s.move(L, g.x, g.z, 1);
  }
  return L;
};
var herd = (s, o) => {
  if (s.t % 50) return;
  const L = s.U.filter((u) => u.o === o && !u.or && !u.tg && !u.gd), H2 = hqs(s);
  if (L.length && H2.length) {
    const g = H2[Math.floor(s.rnd() * H2.length)];
    s.move(L, g.x, g.z, 1);
  }
};
var lost = (s) => {
  if (!s.over && s.P.every((p) => p.tm !== 0 || p.out)) s.over = { tm: 1, t: s.t };
};
var win = (s) => {
  if (!s.over) s.over = { tm: 0, t: s.t };
};
var has = (s, k, n) => [Math.min(n, s.B.filter((b) => b.o === 0 && b.k === k && s.done(b)).length), n];
var un = (s, k, n) => [Math.min(n, s.U.filter((u) => u.o === 0 && (!k || u.k === k)).length), n];
var pt = (s, n) => [Math.min(n, s.pts.filter((p) => p.o === 0).length), n];
var foeCamp = (s, o, bi, ex) => {
  const b = s.M.bases[bi];
  s.camp(o, b.x, b.z);
  for (const [k, dx, dz] of ex) s.build(o, k, Math.floor((b.x + dx + 192) / 3), Math.floor((b.z + dz + 192) / 3), 1);
  for (const u of s.U) if (u.o === o) {
    u.gd = 1;
    u.ax = u.x;
    u.az = u.z;
  }
};
var G = (t, f) => ({ t, f });
var MISS = [
  {
    n: "\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32\u0E02\u0E2D\u0E07\u0E01\u0E23\u0E38\u0E07",
    hint: ["\u0E41\u0E15\u0E30\u0E1B\u0E38\u0E48\u0E21 \u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E25\u0E32\u0E01\u0E44\u0E1B\u0E27\u0E32\u0E07\u0E43\u0E01\u0E25\u0E49\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32", "\u0E41\u0E15\u0E30 \u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27 \u0E08\u0E30\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E17\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19", "\u0E41\u0E15\u0E30\u0E01\u0E25\u0E38\u0E48\u0E21\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E01\u0E25\u0E49\u0E40\u0E2A\u0E32\u0E18\u0E07\u0E2A\u0E35\u0E02\u0E32\u0E27 \u0E22\u0E37\u0E19\u0E23\u0E2D\u0E08\u0E19\u0E18\u0E07\u0E02\u0E36\u0E49\u0E19", "\u0E41\u0E15\u0E30\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E14\u0E32\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E1E\u0E25\u0E18\u0E19\u0E39", "\u0E41\u0E15\u0E30\u0E1B\u0E38\u0E48\u0E21 \u0E17\u0E31\u0E49\u0E07\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E44\u0E1B\u0E17\u0E32\u0E07\u0E17\u0E35\u0E48\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E21\u0E32"],
    b: "\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07\u0E04\u0E37\u0E2D\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E22\u0E36\u0E14\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32 \u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E44\u0E25\u0E48\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E17\u0E35\u0E48\u0E21\u0E32\u0E41\u0E22\u0E48\u0E07\u0E02\u0E49\u0E32\u0E27",
    know: "\u0E17\u0E35\u0E48\u0E25\u0E38\u0E48\u0E21\u0E2A\u0E2D\u0E07\u0E1D\u0E31\u0E48\u0E07\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E2B\u0E25\u0E48\u0E07\u0E1B\u0E25\u0E39\u0E01\u0E02\u0E49\u0E32\u0E27\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E02\u0E2D\u0E07\u0E01\u0E23\u0E38\u0E07\u0E28\u0E23\u0E35\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32 \u0E02\u0E49\u0E32\u0E27\u0E08\u0E36\u0E07\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E17\u0E31\u0E49\u0E07\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E",
    src: "\u0E28\u0E34\u0E25\u0E1B\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21",
    url: "https://www.silpa-mag.com/?p=27300",
    sea: 0,
    set(s) {
      const b = s.M.bases[0];
      s.camp(0, b.x, b.z);
      s.X = { w: 0 };
    },
    goals: [G("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23", (s) => has(s, "fuek", 1)), G("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27", (s) => has(s, "yung", 1)), G("\u0E22\u0E36\u0E14\u0E18\u0E07 2 \u0E41\u0E2B\u0E48\u0E07\u0E43\u0E19\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07", (s) => pt(s, 2)), G("\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 12 \u0E04\u0E19", (s) => [Math.max(s.X.g3 | 0, un(s, null, 12)[0]), 12]), G("\u0E44\u0E25\u0E48\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E17\u0E35\u0E48\u0E1A\u0E38\u0E01\u0E21\u0E32", (s) => [s.X.w === 2 && !s.U.some((u) => u.o === 1) ? 1 : 0, 1])],
    tick(s) {
      if (s.U.filter((u) => u.o === 0).length >= 12) s.X.g3 = 12;
      if (s.X.w === 0 && (MISS[0].goals.slice(0, 4).every((g) => {
        const [a, b] = g.f(s);
        return a >= b;
      }) || s.t > 4800)) {
        s.X.w = 2;
        sent(s, 1, { dab: 4, hok: 2 }, "n");
        s.ev.push({ e: "say", m: "\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E21\u0E32\u0E17\u0E32\u0E07\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E40\u0E2B\u0E19\u0E37\u0E2D" });
      }
    }
  },
  {
    n: "\u0E1B\u0E49\u0E2D\u0E21\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33",
    b: "\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E08\u0E30\u0E21\u0E32 5 \u0E23\u0E30\u0E25\u0E2D\u0E01 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1B\u0E49\u0E2D\u0E21\u0E1B\u0E37\u0E19\u0E04\u0E38\u0E21\u0E2A\u0E30\u0E1E\u0E32\u0E19 \u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E44\u0E27\u0E49",
    know: "\u0E1B\u0E49\u0E2D\u0E21\u0E40\u0E1E\u0E0A\u0E23\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E23\u0E07\u0E17\u0E35\u0E48\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E21\u0E32\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E17\u0E32\u0E07\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01\u0E40\u0E09\u0E35\u0E22\u0E07\u0E43\u0E15\u0E49\u0E02\u0E2D\u0E07\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E04\u0E2D\u0E22\u0E04\u0E38\u0E21\u0E17\u0E48\u0E32\u0E17\u0E35\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34\u0E15\u0E49\u0E2D\u0E07\u0E17\u0E2D\u0E14\u0E2A\u0E21\u0E2D\u0E23\u0E2D\u0E15\u0E23\u0E27\u0E08",
    src: "ayutthaya-history.com",
    url: "https://ayutthaya-history.com/pom-phet.html",
    sea: 0,
    r: 360,
    set(s) {
      const b = s.M.bases[0];
      s.camp(0, b.x, b.z);
      s.build(0, "fuek", 69, 66, 1);
      s.X = { w: 0, nx: 900 };
    },
    goals: [G("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1B\u0E49\u0E2D\u0E21\u0E1B\u0E37\u0E19 3 \u0E2B\u0E25\u0E31\u0E07", (s) => has(s, "pom", 3)), G("\u0E15\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01 5 \u0E23\u0E30\u0E25\u0E2D\u0E01", (s) => [s.X.w - (s.X.w && s.U.some((u) => u.o === 1) ? 1 : 0), 5])],
    tick(s) {
      if (s.t >= s.X.nx && s.X.w < 5) {
        const w = ++s.X.w;
        s.X.nx = s.t + 750;
        const e = ["n", "e", "s", "w", "n"][w - 1];
        sent(s, 1, { dab: 2 + w * 1.4, hok: 1 + w, tha: w * 1.2, ma: w > 2 ? w - 1 : 0 }, e);
        s.ev.push({ e: "say", m: `\u0E23\u0E30\u0E25\u0E2D\u0E01\u0E17\u0E35\u0E48 ${w} \u0E21\u0E32\u0E17\u0E32\u0E07${{ n: "\u0E40\u0E2B\u0E19\u0E37\u0E2D", e: "\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01", s: "\u0E43\u0E15\u0E49", w: "\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01" }[e]}` });
      }
    }
  },
  {
    n: "\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E0A\u0E49\u0E32\u0E07",
    b: "\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14 \u0E1D\u0E36\u0E01\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01 \u0E41\u0E25\u0E49\u0E27\u0E44\u0E1B\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E17\u0E32\u0E07\u0E40\u0E2B\u0E19\u0E37\u0E2D",
    know: "\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E04\u0E25\u0E49\u0E2D\u0E07\u0E0A\u0E49\u0E32\u0E07\u0E17\u0E33\u0E08\u0E32\u0E01\u0E0B\u0E38\u0E07\u0E15\u0E49\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E17\u0E35\u0E48\u0E40\u0E23\u0E35\u0E22\u0E01\u0E27\u0E48\u0E32\u0E40\u0E2A\u0E32\u0E15\u0E30\u0E25\u0E38\u0E07 \u0E1B\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E07\u0E2B\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19\u0E23\u0E32\u0E27\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E04\u0E37\u0E1A\u0E25\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E2D\u0E01",
    src: "Thai PBS",
    url: "https://www.thaipbs.or.th/news/content/280452",
    sea: 0,
    r: 420,
    w: 420,
    set(s) {
      const b = s.M.bases[0];
      s.camp(0, b.x, b.z);
      s.build(0, "fuek", 69, 66, 1);
      foeCamp(s, 1, 3, [["pom", -20, 18], ["pom", 16, 20], ["fuek", 18, -8]]);
      for (let i = 0; i < 5; i++) s.unit(1, i % 2 ? "tha" : "dab", -22 + i * 3, -132).gd = 1;
      s.X = { nx: 2400 };
    },
    goals: [G("\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 2", (s) => [Math.min(2, s.P[0].lv), 2]), G("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E0A\u0E49\u0E32\u0E07", (s) => has(s, "pha", 1)), G("\u0E1D\u0E36\u0E01\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01 2 \u0E40\u0E0A\u0E37\u0E2D\u0E01", (s) => [Math.max(s.X.g | 0, un(s, "chang", 2)[0]), 2]), G("\u0E23\u0E37\u0E49\u0E2D\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01", (s) => [s.P[1].out ? 1 : 0, 1])],
    tick(s) {
      if (un(s, "chang", 2)[0] === 2) s.X.g = 2;
      if (s.t >= s.X.nx && !s.P[1].out) {
        s.X.nx = s.t + 1300;
        sent(s, 1, { dab: 3, tha: 2, hok: 1 }, "n");
      }
    }
  },
  {
    n: "\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01",
    b: "\u0E19\u0E49\u0E33\u0E01\u0E33\u0E25\u0E31\u0E07\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07 \u0E17\u0E2B\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E25\u0E33\u0E1A\u0E32\u0E01\u0E41\u0E15\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E25\u0E48\u0E19\u0E16\u0E36\u0E07\u0E17\u0E38\u0E01\u0E17\u0E35\u0E48 \u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A\u0E44\u0E1B\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01",
    know: "\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32\u0E21\u0E35\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E25\u0E49\u0E2D\u0E21\u0E17\u0E38\u0E01\u0E14\u0E49\u0E32\u0E19\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E35\u0E48\u0E25\u0E38\u0E48\u0E21 \u0E1E\u0E2D\u0E16\u0E36\u0E07\u0E24\u0E14\u0E39\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01\u0E19\u0E49\u0E33\u0E08\u0E30\u0E17\u0E48\u0E27\u0E21 \u0E04\u0E19\u0E08\u0E36\u0E07\u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E25\u0E30\u0E04\u0E39\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E32\u0E07\u0E2A\u0E31\u0E0D\u0E08\u0E23",
    src: "\u0E21\u0E15\u0E34\u0E0A\u0E19",
    url: "https://www.matichon.co.th/prachachuen/news_1161902",
    sea: [["dry", 300], ["rise", 300], ["flood", 9e8], ["fall", 300]],
    lv: 2,
    r: 480,
    w: 520,
    set(s) {
      const b = s.M.bases[0];
      s.camp(0, b.x, b.z);
      s.build(0, "fuek", 69, 66, 1);
      const c = s.near(2, (64 + 22) * 128 + 60, 40);
      s.unit(0, "ruea", -14, 78);
      s.unit(0, "ruea", -4, 76);
      foeCamp(s, 1, 4, [["pom", -20, -14], ["pom", -22, 12], ["pom", 4, -24]]);
      s.X = { nx: 1800 };
    },
    goals: [G("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D", (s) => has(s, "uthu", 1)), G("\u0E21\u0E35\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A 5 \u0E25\u0E33", (s) => [Math.max(s.X.g | 0, un(s, "ruea", 5)[0]), 5]), G("\u0E23\u0E37\u0E49\u0E2D\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01", (s) => [s.P[1].out ? 1 : 0, 1])],
    tick(s) {
      s.X.g = Math.max(s.X.g | 0, un(s, "ruea", 5)[0]);
      if (s.t >= s.X.nx && !s.P[1].out) {
        s.X.nx = s.t + 1200;
        const c = s.near(2, 30 * 128 + 100, 40), L = [];
        for (let i = 0; i < 2; i++) L.push(s.unit(1, "ruea", 160 + i * 6, -34));
        s.move(L, 20, 70, 1);
        s.ev.push({ e: "say", m: "\u0E40\u0E23\u0E37\u0E2D\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E21\u0E32\u0E17\u0E32\u0E07\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E1B\u0E48\u0E32\u0E2A\u0E31\u0E01" });
      }
    }
  },
  {
    n: "\u0E02\u0E1A\u0E27\u0E19\u0E02\u0E49\u0E32\u0E27\u0E40\u0E02\u0E49\u0E32\u0E01\u0E23\u0E38\u0E07",
    b: "\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E02\u0E49\u0E32\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E21\u0E32\u0E08\u0E32\u0E01\u0E17\u0E34\u0E28\u0E43\u0E15\u0E49 \u0E04\u0E38\u0E49\u0E21\u0E01\u0E31\u0E19\u0E43\u0E2B\u0E49\u0E16\u0E36\u0E07\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 4 \u0E40\u0E25\u0E48\u0E21",
    know: "\u0E02\u0E49\u0E32\u0E27\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E37\u0E0A\u0E40\u0E28\u0E23\u0E29\u0E10\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E02\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32\u0E21\u0E32\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E41\u0E23\u0E01\u0E15\u0E31\u0E49\u0E07\u0E01\u0E23\u0E38\u0E07 \u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E02\u0E2D\u0E07\u0E1B\u0E48\u0E32\u0E41\u0E25\u0E30\u0E1B\u0E25\u0E32\u0E19\u0E49\u0E33\u0E08\u0E37\u0E14",
    src: "\u0E28\u0E34\u0E25\u0E1B\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21",
    url: "https://www.silpa-mag.com/?p=33900",
    sea: 0,
    r: 380,
    w: 300,
    set(s) {
      const b = s.M.bases[0];
      s.camp(0, b.x, b.z);
      s.build(0, "fuek", 69, 66, 1);
      for (let i = 0; i < 3; i++) s.unit(0, "ma", -30 + i * 3, 64);
      s.X = { in: 0, go: 0, n: 0, nx: 700 };
    },
    goals: [G("\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E16\u0E36\u0E07\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32 4 \u0E40\u0E25\u0E48\u0E21", (s) => [Math.min(4, s.X.in), 4])],
    tick(s) {
      const X = s.X, h = hqs(s)[0];
      if (!h) return;
      if (X.n < 6 && s.t >= 600 + X.n * 420) {
        X.n++;
        const u = s.unit(0, "kw", -46, 170);
        u.kw = 1;
        if (X.n === 1) s.ev.push({ e: "say", m: "\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E02\u0E49\u0E32\u0E27\u0E40\u0E25\u0E48\u0E21\u0E41\u0E23\u0E01\u0E2D\u0E2D\u0E01\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E08\u0E32\u0E01\u0E17\u0E34\u0E28\u0E43\u0E15\u0E49\u0E41\u0E25\u0E49\u0E27" });
      }
      for (const u of s.U) if (u.kw && u.hp > 0) {
        if (!u.or) s.move([u], h.x, h.z + 13, 0);
        const dx = u.x - h.x, dz = u.z - h.z;
        if (dx * dx + dz * dz < 420) {
          X.in++;
          u.hp = 0;
          u.kw = 0;
          u.in = 1;
          s.P[0].r += 80;
          s.P[0].ret--;
          s.ev.push({ e: "say", m: `\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E16\u0E36\u0E07\u0E41\u0E25\u0E49\u0E27 ${X.in} \u0E40\u0E25\u0E48\u0E21` });
        }
      }
      if (s.t >= X.nx && X.n <= 6 && s.t < 4200) {
        X.nx = s.t + 560;
        X.k = (X.k | 0) + 1;
        const L = [];
        for (let i = 0; i < 3 + X.k * 0.6; i++) L.push(s.unit(1, i % 3 === 2 ? "tha" : i % 2 ? "ma" : "dab", (X.k % 2 ? -110 : 70) + i * 3, 150));
        s.move(L, -36, 122, 1);
      }
      if (X.n === 6 && X.in < 4 && !s.U.some((u) => u.kw) && s.t > 3e3) s.P[0].out = 1;
    }
  },
  {
    n: "\u0E28\u0E36\u0E01\u0E43\u0E2B\u0E0D\u0E48\u0E23\u0E31\u0E01\u0E29\u0E32\u0E01\u0E23\u0E38\u0E07",
    b: "\u0E17\u0E31\u0E1E\u0E43\u0E2B\u0E0D\u0E48\u0E25\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E35\u0E48\u0E17\u0E34\u0E28 \u0E22\u0E31\u0E19\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49\u0E08\u0E19\u0E19\u0E49\u0E33\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E21\u0E32\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07 \u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E08\u0E30\u0E15\u0E49\u0E2D\u0E07\u0E16\u0E2D\u0E22",
    know: "\u0E1E\u0E07\u0E28\u0E32\u0E27\u0E14\u0E32\u0E23\u0E1E\u0E21\u0E48\u0E32\u0E40\u0E25\u0E48\u0E32\u0E27\u0E48\u0E32\u0E1D\u0E48\u0E32\u0E22\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32\u0E40\u0E04\u0E22\u0E2B\u0E27\u0E31\u0E07\u0E1E\u0E36\u0E48\u0E07\u0E24\u0E14\u0E39\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01 \u0E40\u0E1E\u0E23\u0E32\u0E30\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E19\u0E49\u0E33\u0E21\u0E32\u0E17\u0E31\u0E1E\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07\u0E25\u0E49\u0E2D\u0E21\u0E2D\u0E22\u0E39\u0E48\u0E19\u0E2D\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E08\u0E30\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49\u0E22\u0E32\u0E01",
    src: "KMUTT Library",
    url: "https://www.lib.kmutt.ac.th/?p=65850",
    sea: [["dry", 6e3], ["rise", 400], ["flood", 9e8], ["fall", 300]],
    lv: 2,
    r: 600,
    w: 600,
    set(s) {
      const b = s.M.bases[0];
      s.camp(0, b.x, b.z);
      s.build(0, "fuek", 69, 66, 1);
      s.build(0, "pom", 86, 66, 1);
      s.build(0, "pom", 40, 66, 1);
      s.build(0, "pom", 62, 48, 1);
      s.build(0, "yung", 52, 74, 1);
      s.X = { w: 0, nx: 700 };
    },
    goals: [G("\u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E08\u0E19\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07", (s) => [Math.min(600, Math.floor((s.sea > 1 ? 6e3 : s.t) / 10)), 600])],
    tick(s) {
      const X = s.X;
      if (s.sea >= 1 && s.wl >= 5 && !X.end) {
        X.end = 1;
        s.ev.push({ e: "say", m: "\u0E19\u0E49\u0E33\u0E21\u0E32\u0E41\u0E25\u0E49\u0E27 \u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E16\u0E2D\u0E22\u0E17\u0E31\u0E1E" });
        for (const u of s.U) if (u.o === 1) u.hp = 0;
      }
      if (s.t >= X.nx && s.t < 5800) {
        const w = ++X.w, e = "nesw"[w % 4];
        X.nx = s.t + Math.max(420, 640 - w * 22);
        sent(s, 1, { dab: 2 + w * 0.78, hok: 1 + w * 0.5, tha: 1 + w * 0.6, ma: w > 3 ? w * 0.35 : 0, chang: w > 5 ? w * 0.18 : 0, puen: w > 7 ? 1 : 0 }, e);
        if (w > 5) sent(s, 1, { dab: w * 0.6, hok: w * 0.3 }, "nesw"[(w + 2) % 4]);
      }
    }
  }
];
var defTick = (s) => {
  const X = s.X, o = s.P.length - 1, np = o;
  if (X.w < 12 && s.t >= X.nx) {
    const w = ++X.w, k = (0.62 + np * 0.38) * [0.5, 0.8, 1.15][X.d];
    X.nx = s.t + 620;
    const es = w < 3 ? ["nesw"[w % 4]] : w < 8 ? ["nesw"[w % 4], "nesw"[(w + 2) % 4]] : ["n", "e", "s", "w"];
    for (const e of es) {
      const q = k / Math.sqrt(es.length);
      sent(s, o, { dab: (1.5 + w * 0.9) * q, hok: (1 + w * 0.55) * q, tha: (1 + w * 0.6) * q, ma: w > 3 ? w * 0.3 * q : 0, chang: w > 5 ? w * 0.2 * q : 0, puen: w > 7 ? w * 0.1 * q : 0 }, e);
    }
    s.ev.push({ e: "say", m: `\u0E23\u0E30\u0E25\u0E2D\u0E01\u0E17\u0E35\u0E48 ${w} \u0E08\u0E32\u0E01 12` });
  }
  herd(s, o);
  lost(s);
  if (X.w >= 12 && !s.U.some((u) => u.o === o)) win(s);
};
function mkOpts(c) {
  if (c.mode === "mis") {
    const m = MISS[c.mi];
    return { map: "isle", seed: c.seed, noWin: 1, mis: m, players: [{ ...c.players[0], tm: 0, r: m.r || 300, w: m.w || 300, lv: m.lv || 1 }, { n: "\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01", tm: 1, nat: 1, col: 7, r: 0, w: 0 }], noSea: !m.sea, sea: m.sea || null, setup: m.set, tick(s) {
      if (s.over) return;
      m.tick(s);
      if (!m.sea || 1) {
        if (c.mi !== 4 && c.mi !== 2 && c.mi !== 3) herd(s, 1);
        else if (s.t % 50 === 0) {
          const L = s.U.filter((u) => u.o === 1 && !u.gd && !u.or && !u.tg && u.k !== "ruea"), h = hqs(s)[0];
          if (L.length && h) s.move(L, h.x, h.z, 1);
        }
      }
      lost(s);
      if (!s.over && m.goals.every((g) => {
        const [a, b] = g.f(s);
        return a >= b;
      })) win(s);
    } };
  }
  if (c.mode === "def") {
    const P = c.players.map((p, i) => ({ ...p, tm: 0, ai: null, r: 380, w: 380 }));
    return { map: "isle", seed: c.seed, noWin: 1, players: [...P, { n: "\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01", tm: 1, nat: 1, col: 7, r: 0, w: 0 }], setup(s) {
      P.forEach((p, i) => {
        const b = s.M.bases[P.length === 1 ? 0 : i];
        s.camp(i, b.x, b.z);
      });
      s.X = { w: 0, nx: 900, d: c.lv || 0 };
    }, tick: defTick };
  }
  return { map: c.map, seed: c.seed, players: c.players };
}
var mkSim = (c) => new Sim(mkOpts(c));

// src/server.js
var PORT = +(process.env.PORT || 8790);
var HOST = process.env.HOST || "127.0.0.1";
var ORI = (process.env.ORIGINS || "https://witsaoo-jpg.github.io").split(",").map((s) => s.trim()).filter(Boolean);
var MAXR = +(process.env.MAX_ROOMS || 20);
var MAXC = 100;
var NM = /* @__PURE__ */ new Set(["\u0E02\u0E38\u0E19\u0E1E\u0E25\u0E0A\u0E49\u0E32\u0E07\u0E40\u0E1C\u0E37\u0E2D\u0E01", "\u0E2B\u0E21\u0E37\u0E48\u0E19\u0E2B\u0E32\u0E0D", "\u0E41\u0E21\u0E48\u0E17\u0E31\u0E1E\u0E2B\u0E0D\u0E34\u0E07", "\u0E02\u0E38\u0E19\u0E28\u0E36\u0E01\u0E1A\u0E32\u0E07\u0E01\u0E30\u0E08\u0E30", "\u0E19\u0E32\u0E22\u0E01\u0E2D\u0E07\u0E40\u0E23\u0E37\u0E2D", "\u0E1E\u0E23\u0E32\u0E19\u0E17\u0E38\u0E48\u0E07\u0E2B\u0E31\u0E19\u0E15\u0E23\u0E32", "\u0E02\u0E38\u0E19\u0E14\u0E32\u0E1A\u0E17\u0E2D\u0E07", "\u0E2B\u0E25\u0E27\u0E07\u0E21\u0E49\u0E32\u0E40\u0E23\u0E47\u0E27", "\u0E04\u0E23\u0E39\u0E21\u0E27\u0E22\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32", "\u0E40\u0E08\u0E49\u0E32\u0E17\u0E48\u0E32\u0E1B\u0E49\u0E2D\u0E21\u0E40\u0E1E\u0E0A\u0E23", "\u0E0A\u0E32\u0E27\u0E1A\u0E49\u0E32\u0E19\u0E42\u0E1E\u0E18\u0E34\u0E4C", "\u0E19\u0E31\u0E01\u0E18\u0E19\u0E39\u0E25\u0E1E\u0E1A\u0E38\u0E23\u0E35"]);
var R = /* @__PURE__ */ new Map();
var T = /* @__PURE__ */ new Map();
var log = (...a) => console.log((/* @__PURE__ */ new Date()).toISOString().slice(0, 19), ...a);
var srv = http.createServer((q, s) => {
  if (q.url === "/health") {
    s.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    s.end(JSON.stringify({ ok: true, ver: "04b1d814", rooms: R.size, players: W.clients.size, up: Math.round(process.uptime()) }));
  } else {
    s.writeHead(404);
    s.end();
  }
});
var W = new import_websocket_server.default({ noServer: true, maxPayload: 16384, perMessageDeflate: { threshold: 2048 } });
srv.on("upgrade", (q, k, h) => {
  const o = q.headers.origin || "";
  if (new URL(q.url, "http://x").pathname !== "/ws" || !(ORI.includes("*") || ORI.includes(o)) || W.clients.size >= MAXC) {
    k.write("HTTP/1.1 403 Forbidden\r\n\r\n");
    k.destroy();
    return;
  }
  W.handleUpgrade(q, k, h, (w) => {
    w.ip = String(q.headers["cf-connecting-ip"] || "");
    W.emit("connection", w);
  });
});
var F = /* @__PURE__ */ new Map();
setInterval(() => F.clear(), 6e4);
var tx = (w, o) => {
  if (w && w.readyState === 1) w.send(typeof o === "string" ? o : JSON.stringify(o));
};
var all = (r, o) => {
  const s = JSON.stringify(o);
  for (const p of r.pl) tx(p.w, s);
};
var can = (r) => {
  const n = r.pl.length, c = r.cfg;
  if (c.mode === "def") return n > 3 ? "\u0E42\u0E2B\u0E21\u0E14\u0E19\u0E35\u0E49\u0E40\u0E25\u0E48\u0E19\u0E44\u0E14\u0E49 3 \u0E04\u0E19" : "";
  if (c.mode === "team") return n + c.bots === 4 ? "" : "\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E04\u0E23\u0E1A 4 \u0E17\u0E31\u0E1E \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E2D\u0E21\u0E44\u0E14\u0E49";
  return n + c.bots >= 2 ? "" : "\u0E23\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E2D\u0E21";
};
var lob = (r) => r.pl.forEach((p, i) => tx(p.w, { m: "room", code: r.code, you: i, host: r.host, cfg: r.cfg, can: !can(r), why: can(r), players: r.pl.map((q) => ({ n: q.n, off: !q.w })) }));
var uniq = (r, n) => {
  let k = n, i = 2;
  while (r.pl.some((p) => p.n === k)) k = n + " " + i++;
  return k;
};
var kill = (r, why) => {
  clearInterval(r.iv);
  clearTimeout(r.to);
  for (const p of r.pl) {
    T.delete(p.tok);
    if (p.w) p.w.p = null;
  }
  R.delete(r.code);
  log("\u0E1B\u0E34\u0E14\u0E2B\u0E49\u0E2D\u0E07", r.code, why);
};
function begin(r) {
  const c = r.cfg, n = r.pl.length, P = r.pl.map((p, i) => ({ n: p.n, col: i }));
  for (let i = 0; i < (c.mode === "def" ? 0 : c.bots); i++) P.push({ n: "\u0E04\u0E2D\u0E21 " + (i + 1), col: n + i, ai: c.lv });
  const bs = c.map === "banks" ? P.length === 2 ? [0, 1] : [0, 1, 2, 3] : [0, 1, 2, 3];
  const cfg = c.mode === "def" ? { mode: "def", lv: c.lv, seed: randomInt(1e6), players: P } : { mode: "vs", map: P.length > 2 && c.map === "banks" && c.mode === "ffa" ? "four" : c.map, seed: randomInt(1e6), players: P.map((p, i) => ({ ...p, tm: c.mode === "team" ? i % 2 : i, base: bs[i] })) };
  r.g = cfg;
  r.sim = mkSim(cfg);
  r.q = [];
  r.last = Date.now();
  r.pl.forEach((p, i) => tx(p.w, { m: "start", cfg, you: i, tok: p.tok }));
  log("\u0E40\u0E23\u0E34\u0E48\u0E21", r.code, c.mode, "\u0E04\u0E19", n, "\u0E04\u0E2D\u0E21", P.length - n);
  r.t0 = Date.now() + 2500;
  r.iv = setInterval(() => loop(r), 25);
}
function loop(r) {
  const now = Date.now();
  let k = 0;
  while (now >= r.t0 + r.sim.t * 100 && k++ < 5) {
    const c = r.q.splice(0, 200);
    r.sim.step(c.map(([o, c2]) => ({ o, c: c2 })));
    all(r, { m: "k", t: r.sim.t, c });
    if (r.sim.t % 50 === 0) {
      r.hs = r.hs || /* @__PURE__ */ new Map();
      r.hs.set(r.sim.t, r.sim.hash());
      if (r.hs.size > 24) r.hs.delete(r.hs.keys().next().value);
    }
    if (r.sim.over && !r.fin) {
      r.fin = 1;
      log("\u0E08\u0E1A", r.code, "\u0E1D\u0E48\u0E32\u0E22", r.sim.over.tm);
      r.to = setTimeout(() => kill(r, "\u0E08\u0E1A\u0E40\u0E01\u0E21"), 6e4);
    }
  }
  if (k > 5) r.t0 = now - r.sim.t * 100;
  for (let i = 0; i < r.pl.length; i++) {
    const p = r.pl[i];
    if (!p.w && p.off && !p.ai && now - p.off > 45e3) {
      p.ai = 1;
      r.q.push([i, { t: "_ai", v: 1 }]);
      all(r, { m: "left", n: p.n, ai: 1 });
    }
  }
  if (r.pl.every((p) => !p.w) && now - Math.max(...r.pl.map((p) => p.off || 0)) > 18e4) kill(r, "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E19\u0E2D\u0E22\u0E39\u0E48");
}
var H = {
  new(w, m) {
    if (R.size >= MAXR) return tx(w, { m: "err", t: "\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27 \u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E20\u0E32\u0E22\u0E2B\u0E25\u0E31\u0E07", x: 1 });
    let c;
    do
      c = String(randomInt(1e3, 1e4));
    while (R.has(c));
    const r = { code: c, pl: [], host: 0, cfg: { mode: "def", map: "banks", lv: 0, bots: 0 }, at: Date.now() };
    R.set(c, r);
    add(r, w, m.n);
    log("\u0E15\u0E31\u0E49\u0E07\u0E2B\u0E49\u0E2D\u0E07", c);
  },
  join(w, m) {
    const bad = F.get(w.ip) || 0;
    if (bad > 15) return tx(w, { m: "err", t: "\u0E43\u0E2A\u0E48\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E34\u0E14\u0E2B\u0E25\u0E32\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07 \u0E23\u0E2D 1 \u0E19\u0E32\u0E17\u0E35\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48", x: 1 });
    const r = R.get(String(m.code));
    if (!r && F.set(w.ip, bad + 1)) return tx(w, { m: "err", t: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E15\u0E23\u0E27\u0E08\u0E23\u0E2B\u0E31\u0E2A\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07", x: 1 });
    if (r.sim) return tx(w, { m: "err", t: "\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E40\u0E23\u0E34\u0E48\u0E21\u0E44\u0E1B\u0E41\u0E25\u0E49\u0E27", x: 1 });
    if (r.pl.length >= 4) return tx(w, { m: "err", t: "\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E15\u0E47\u0E21", x: 1 });
    add(r, w, m.n);
  },
  re(w, m) {
    const p = typeof m.tok === "string" && T.get(m.tok);
    if (!p || !p.r.sim) return tx(w, { m: "err", t: "\u0E40\u0E01\u0E21\u0E19\u0E31\u0E49\u0E19\u0E08\u0E1A\u0E44\u0E1B\u0E41\u0E25\u0E49\u0E27", x: 1 });
    const r = p.r, i = r.pl.indexOf(p);
    if (p.w && p.w !== w) {
      p.w.p = null;
      p.w.close();
    }
    p.w = w;
    w.p = p;
    p.off = 0;
    if (p.ai) {
      p.ai = 0;
      r.q.push([i, { t: "_ai", v: -1 }]);
    }
    tx(w, { m: "full", cfg: r.g, you: i, tok: p.tok, s: r.sim.save() });
    r.pl.forEach((q) => q !== p && tx(q.w, { m: "back", n: p.n }));
  },
  set(w, m) {
    const p = w.p, r = p && p.r;
    if (!r || r.sim || r.pl.indexOf(p) !== r.host) return;
    const c = r.cfg, v = m.v;
    if (m.k === "mode" && ["def", "ffa", "team"].includes(v)) {
      c.mode = v;
      if (v === "def") c.bots = 0;
      if (v === "team") c.bots = Math.max(0, 4 - r.pl.length);
    }
    if (m.k === "map" && ["banks", "four"].includes(v)) c.map = v;
    if (m.k === "lv" && [0, 1, 2].includes(v)) c.lv = v;
    if (m.k === "bots" && Number.isInteger(v) && v >= 0 && v + r.pl.length <= 4) c.bots = v;
    lob(r);
  },
  go(w) {
    const p = w.p, r = p && p.r;
    if (!r || r.sim || r.pl.indexOf(p) !== r.host || can(r)) return;
    begin(r);
  },
  c(w, m) {
    const p = w.p, r = p && p.r;
    if (!r || !r.sim || r.fin || !m.c || typeof m.c !== "object" || typeof m.c.t !== "string" || m.c.t[0] === "_") return;
    const i = r.pl.indexOf(p), c = {};
    for (const k of ["t", "u", "x", "z", "a", "g", "h", "k", "b", "n"]) if (m.c[k] !== void 0) c[k] = m.c[k];
    if (JSON.stringify(c).length < 2600 && r.q.length < 400) r.q.push([i, c]);
  },
  h(w, m) {
    const p = w.p, r = p && p.r;
    if (!r || !r.sim || !r.hs) return;
    const h = r.hs.get(m.t);
    if (h !== void 0 && h !== m.h && Date.now() - (p.fs || 0) > 3e3) {
      p.fs = Date.now();
      log("\u0E20\u0E32\u0E1E\u0E44\u0E21\u0E48\u0E15\u0E23\u0E07 \u0E2A\u0E48\u0E07\u0E2A\u0E20\u0E32\u0E1E\u0E43\u0E2B\u0E21\u0E48", r.code, m.t);
      tx(w, { m: "full", s: r.sim.save() });
    }
  },
  say(w, m) {
    const p = w.p, r = p && p.r;
    if (!r || !r.sim || !Number.isInteger(m.i) || m.i < 0 || m.i > 7 || Date.now() - (p.sy || 0) < 1500) return;
    p.sy = Date.now();
    all(r, { m: "say", o: r.pl.indexOf(p), i: m.i });
  }
};
function add(r, w, n) {
  if (w.p) gone(w);
  const p = { r, w, n: uniq(r, NM.has(n) ? n : "\u0E0A\u0E32\u0E27\u0E1A\u0E49\u0E32\u0E19\u0E42\u0E1E\u0E18\u0E34\u0E4C"), tok: randomBytes(16).toString("hex"), off: 0 };
  r.pl.push(p);
  T.set(p.tok, p);
  w.p = p;
  if (r.cfg.mode === "team") r.cfg.bots = Math.max(0, 4 - r.pl.length);
  r.cfg.bots = Math.min(r.cfg.bots, 4 - r.pl.length);
  lob(r);
}
function gone(w) {
  const p = w.p;
  w.p = null;
  if (!p || p.w !== w) return;
  const r = p.r;
  p.w = null;
  if (r.sim) {
    p.off = Date.now();
    if (!r.fin) all(r, { m: "left", n: p.n, ai: 0 });
    return;
  }
  const i = r.pl.indexOf(p);
  r.pl.splice(i, 1);
  T.delete(p.tok);
  if (!r.pl.length) kill(r, "\u0E2D\u0E2D\u0E01\u0E2B\u0E21\u0E14");
  else {
    if (i < r.host || r.host >= r.pl.length) r.host = Math.max(0, r.host - 1);
    if (i === r.host) r.host = 0;
    lob(r);
  }
}
W.on("connection", (w) => {
  w.al = 1;
  w.n = 0;
  w.t = Date.now();
  w.on("pong", () => w.al = 1);
  w.on("message", (d, bin) => {
    const now = Date.now();
    if (now - w.t > 1e3) {
      w.t = now;
      w.n = 0;
    }
    if (++w.n > 60 || bin) return w.n > 300 ? w.close() : 0;
    let m;
    try {
      m = JSON.parse(d);
    } catch (_) {
      return;
    }
    if (m && typeof m === "object" && Object.hasOwn(H, m.m)) try {
      if (["new", "join", "re"].includes(m.m) && m.v !== "04b1d814") {
        tx(w, { m: "err", t: "\u0E40\u0E01\u0E21\u0E01\u0E31\u0E1A\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E04\u0E19\u0E25\u0E30\u0E23\u0E38\u0E48\u0E19 \u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E41\u0E25\u0E49\u0E27\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E21\u0E48\u0E15\u0E2D\u0E19\u0E21\u0E35\u0E40\u0E19\u0E47\u0E15", x: 1 });
        return;
      }
      H[m.m](w, m);
    } catch (e) {
      log("\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14", e.message);
    }
  });
  w.on("close", () => gone(w));
  w.on("error", () => {
  });
});
setInterval(() => {
  for (const w of W.clients) {
    if (!w.al) {
      w.terminate();
      continue;
    }
    w.al = 0;
    w.ping();
  }
  for (const r of R.values()) if (!r.sim && Date.now() - r.at > 36e5) kill(r, "\u0E23\u0E2D\u0E19\u0E32\u0E19\u0E40\u0E01\u0E34\u0E19");
}, 15e3);
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => {
  for (const w of W.clients) w.close(1001);
  srv.close();
  setTimeout(() => process.exit(0), 300);
});
srv.listen(PORT, HOST, () => log(`\u0E28\u0E36\u0E01\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E17\u0E35\u0E48 http://${HOST}:${PORT} \u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E08\u0E32\u0E01 ${ORI.join(" ")}`));
