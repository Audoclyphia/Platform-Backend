/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.documentation = (function() {

    /**
     * Namespace documentation.
     * @exports documentation
     * @namespace
     */
    var documentation = {};

    documentation.Repository = (function() {

        /**
         * Properties of a Repository.
         * @memberof documentation
         * @interface IRepository
         * @property {string|null} [name] Repository name
         * @property {string|null} [owner] Repository owner
         * @property {string|null} [full_name] Repository full_name
         * @property {string|null} [description] Repository description
         * @property {string|null} [language] Repository language
         * @property {Array.<string>|null} [topics] Repository topics
         * @property {string|null} [default_branch] Repository default_branch
         * @property {string|null} [clone_url] Repository clone_url
         * @property {string|null} [html_url] Repository html_url
         * @property {boolean|null} [is_private] Repository is_private
         * @property {number|Long|null} [size] Repository size
         * @property {number|null} [forks_count] Repository forks_count
         * @property {number|null} [stargazers_count] Repository stargazers_count
         * @property {number|null} [watchers_count] Repository watchers_count
         * @property {number|null} [open_issues_count] Repository open_issues_count
         */

        /**
         * Constructs a new Repository.
         * @memberof documentation
         * @classdesc Represents a Repository.
         * @implements IRepository
         * @constructor
         * @param {documentation.IRepository=} [properties] Properties to set
         */
        function Repository(properties) {
            this.topics = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Repository name.
         * @member {string} name
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.name = "";

        /**
         * Repository owner.
         * @member {string} owner
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.owner = "";

        /**
         * Repository full_name.
         * @member {string} full_name
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.full_name = "";

        /**
         * Repository description.
         * @member {string|null|undefined} description
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.description = null;

        /**
         * Repository language.
         * @member {string|null|undefined} language
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.language = null;

        /**
         * Repository topics.
         * @member {Array.<string>} topics
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.topics = $util.emptyArray;

        /**
         * Repository default_branch.
         * @member {string} default_branch
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.default_branch = "";

        /**
         * Repository clone_url.
         * @member {string} clone_url
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.clone_url = "";

        /**
         * Repository html_url.
         * @member {string} html_url
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.html_url = "";

        /**
         * Repository is_private.
         * @member {boolean} is_private
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.is_private = false;

        /**
         * Repository size.
         * @member {number|Long} size
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.size = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Repository forks_count.
         * @member {number} forks_count
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.forks_count = 0;

        /**
         * Repository stargazers_count.
         * @member {number} stargazers_count
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.stargazers_count = 0;

        /**
         * Repository watchers_count.
         * @member {number} watchers_count
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.watchers_count = 0;

        /**
         * Repository open_issues_count.
         * @member {number} open_issues_count
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.open_issues_count = 0;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Repository.prototype, "_description", {
            get: $util.oneOfGetter($oneOfFields = ["description"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Repository.prototype, "_language", {
            get: $util.oneOfGetter($oneOfFields = ["language"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new Repository instance using the specified properties.
         * @function create
         * @memberof documentation.Repository
         * @static
         * @param {documentation.IRepository=} [properties] Properties to set
         * @returns {documentation.Repository} Repository instance
         */
        Repository.create = function create(properties) {
            return new Repository(properties);
        };

        /**
         * Encodes the specified Repository message. Does not implicitly {@link documentation.Repository.verify|verify} messages.
         * @function encode
         * @memberof documentation.Repository
         * @static
         * @param {documentation.IRepository} message Repository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Repository.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.owner != null && Object.hasOwnProperty.call(message, "owner"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.owner);
            if (message.full_name != null && Object.hasOwnProperty.call(message, "full_name"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.full_name);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.description);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.language);
            if (message.topics != null && message.topics.length)
                for (var i = 0; i < message.topics.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.topics[i]);
            if (message.default_branch != null && Object.hasOwnProperty.call(message, "default_branch"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.default_branch);
            if (message.clone_url != null && Object.hasOwnProperty.call(message, "clone_url"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.clone_url);
            if (message.html_url != null && Object.hasOwnProperty.call(message, "html_url"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.html_url);
            if (message.is_private != null && Object.hasOwnProperty.call(message, "is_private"))
                writer.uint32(/* id 10, wireType 0 =*/80).bool(message.is_private);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.size);
            if (message.forks_count != null && Object.hasOwnProperty.call(message, "forks_count"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.forks_count);
            if (message.stargazers_count != null && Object.hasOwnProperty.call(message, "stargazers_count"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.stargazers_count);
            if (message.watchers_count != null && Object.hasOwnProperty.call(message, "watchers_count"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.watchers_count);
            if (message.open_issues_count != null && Object.hasOwnProperty.call(message, "open_issues_count"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.open_issues_count);
            return writer;
        };

        /**
         * Encodes the specified Repository message, length delimited. Does not implicitly {@link documentation.Repository.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Repository
         * @static
         * @param {documentation.IRepository} message Repository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Repository.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Repository message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Repository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Repository} Repository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Repository.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Repository();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.owner = reader.string();
                        break;
                    }
                case 3: {
                        message.full_name = reader.string();
                        break;
                    }
                case 4: {
                        message.description = reader.string();
                        break;
                    }
                case 5: {
                        message.language = reader.string();
                        break;
                    }
                case 6: {
                        if (!(message.topics && message.topics.length))
                            message.topics = [];
                        message.topics.push(reader.string());
                        break;
                    }
                case 7: {
                        message.default_branch = reader.string();
                        break;
                    }
                case 8: {
                        message.clone_url = reader.string();
                        break;
                    }
                case 9: {
                        message.html_url = reader.string();
                        break;
                    }
                case 10: {
                        message.is_private = reader.bool();
                        break;
                    }
                case 11: {
                        message.size = reader.int64();
                        break;
                    }
                case 12: {
                        message.forks_count = reader.int32();
                        break;
                    }
                case 13: {
                        message.stargazers_count = reader.int32();
                        break;
                    }
                case 14: {
                        message.watchers_count = reader.int32();
                        break;
                    }
                case 15: {
                        message.open_issues_count = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Repository message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Repository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Repository} Repository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Repository.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Repository message.
         * @function verify
         * @memberof documentation.Repository
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Repository.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.owner != null && message.hasOwnProperty("owner"))
                if (!$util.isString(message.owner))
                    return "owner: string expected";
            if (message.full_name != null && message.hasOwnProperty("full_name"))
                if (!$util.isString(message.full_name))
                    return "full_name: string expected";
            if (message.description != null && message.hasOwnProperty("description")) {
                properties._description = 1;
                if (!$util.isString(message.description))
                    return "description: string expected";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                properties._language = 1;
                if (!$util.isString(message.language))
                    return "language: string expected";
            }
            if (message.topics != null && message.hasOwnProperty("topics")) {
                if (!Array.isArray(message.topics))
                    return "topics: array expected";
                for (var i = 0; i < message.topics.length; ++i)
                    if (!$util.isString(message.topics[i]))
                        return "topics: string[] expected";
            }
            if (message.default_branch != null && message.hasOwnProperty("default_branch"))
                if (!$util.isString(message.default_branch))
                    return "default_branch: string expected";
            if (message.clone_url != null && message.hasOwnProperty("clone_url"))
                if (!$util.isString(message.clone_url))
                    return "clone_url: string expected";
            if (message.html_url != null && message.hasOwnProperty("html_url"))
                if (!$util.isString(message.html_url))
                    return "html_url: string expected";
            if (message.is_private != null && message.hasOwnProperty("is_private"))
                if (typeof message.is_private !== "boolean")
                    return "is_private: boolean expected";
            if (message.size != null && message.hasOwnProperty("size"))
                if (!$util.isInteger(message.size) && !(message.size && $util.isInteger(message.size.low) && $util.isInteger(message.size.high)))
                    return "size: integer|Long expected";
            if (message.forks_count != null && message.hasOwnProperty("forks_count"))
                if (!$util.isInteger(message.forks_count))
                    return "forks_count: integer expected";
            if (message.stargazers_count != null && message.hasOwnProperty("stargazers_count"))
                if (!$util.isInteger(message.stargazers_count))
                    return "stargazers_count: integer expected";
            if (message.watchers_count != null && message.hasOwnProperty("watchers_count"))
                if (!$util.isInteger(message.watchers_count))
                    return "watchers_count: integer expected";
            if (message.open_issues_count != null && message.hasOwnProperty("open_issues_count"))
                if (!$util.isInteger(message.open_issues_count))
                    return "open_issues_count: integer expected";
            return null;
        };

        /**
         * Creates a Repository message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Repository
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Repository} Repository
         */
        Repository.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.Repository)
                return object;
            var message = new $root.documentation.Repository();
            if (object.name != null)
                message.name = String(object.name);
            if (object.owner != null)
                message.owner = String(object.owner);
            if (object.full_name != null)
                message.full_name = String(object.full_name);
            if (object.description != null)
                message.description = String(object.description);
            if (object.language != null)
                message.language = String(object.language);
            if (object.topics) {
                if (!Array.isArray(object.topics))
                    throw TypeError(".documentation.Repository.topics: array expected");
                message.topics = [];
                for (var i = 0; i < object.topics.length; ++i)
                    message.topics[i] = String(object.topics[i]);
            }
            if (object.default_branch != null)
                message.default_branch = String(object.default_branch);
            if (object.clone_url != null)
                message.clone_url = String(object.clone_url);
            if (object.html_url != null)
                message.html_url = String(object.html_url);
            if (object.is_private != null)
                message.is_private = Boolean(object.is_private);
            if (object.size != null)
                if ($util.Long)
                    (message.size = $util.Long.fromValue(object.size)).unsigned = false;
                else if (typeof object.size === "string")
                    message.size = parseInt(object.size, 10);
                else if (typeof object.size === "number")
                    message.size = object.size;
                else if (typeof object.size === "object")
                    message.size = new $util.LongBits(object.size.low >>> 0, object.size.high >>> 0).toNumber();
            if (object.forks_count != null)
                message.forks_count = object.forks_count | 0;
            if (object.stargazers_count != null)
                message.stargazers_count = object.stargazers_count | 0;
            if (object.watchers_count != null)
                message.watchers_count = object.watchers_count | 0;
            if (object.open_issues_count != null)
                message.open_issues_count = object.open_issues_count | 0;
            return message;
        };

        /**
         * Creates a plain object from a Repository message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Repository
         * @static
         * @param {documentation.Repository} message Repository
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Repository.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.topics = [];
            if (options.defaults) {
                object.name = "";
                object.owner = "";
                object.full_name = "";
                object.default_branch = "";
                object.clone_url = "";
                object.html_url = "";
                object.is_private = false;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.size = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.size = options.longs === String ? "0" : 0;
                object.forks_count = 0;
                object.stargazers_count = 0;
                object.watchers_count = 0;
                object.open_issues_count = 0;
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.owner != null && message.hasOwnProperty("owner"))
                object.owner = message.owner;
            if (message.full_name != null && message.hasOwnProperty("full_name"))
                object.full_name = message.full_name;
            if (message.description != null && message.hasOwnProperty("description")) {
                object.description = message.description;
                if (options.oneofs)
                    object._description = "description";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                object.language = message.language;
                if (options.oneofs)
                    object._language = "language";
            }
            if (message.topics && message.topics.length) {
                object.topics = [];
                for (var j = 0; j < message.topics.length; ++j)
                    object.topics[j] = message.topics[j];
            }
            if (message.default_branch != null && message.hasOwnProperty("default_branch"))
                object.default_branch = message.default_branch;
            if (message.clone_url != null && message.hasOwnProperty("clone_url"))
                object.clone_url = message.clone_url;
            if (message.html_url != null && message.hasOwnProperty("html_url"))
                object.html_url = message.html_url;
            if (message.is_private != null && message.hasOwnProperty("is_private"))
                object.is_private = message.is_private;
            if (message.size != null && message.hasOwnProperty("size"))
                if (typeof message.size === "number")
                    object.size = options.longs === String ? String(message.size) : message.size;
                else
                    object.size = options.longs === String ? $util.Long.prototype.toString.call(message.size) : options.longs === Number ? new $util.LongBits(message.size.low >>> 0, message.size.high >>> 0).toNumber() : message.size;
            if (message.forks_count != null && message.hasOwnProperty("forks_count"))
                object.forks_count = message.forks_count;
            if (message.stargazers_count != null && message.hasOwnProperty("stargazers_count"))
                object.stargazers_count = message.stargazers_count;
            if (message.watchers_count != null && message.hasOwnProperty("watchers_count"))
                object.watchers_count = message.watchers_count;
            if (message.open_issues_count != null && message.hasOwnProperty("open_issues_count"))
                object.open_issues_count = message.open_issues_count;
            return object;
        };

        /**
         * Converts this Repository to JSON.
         * @function toJSON
         * @memberof documentation.Repository
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Repository.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Repository
         * @function getTypeUrl
         * @memberof documentation.Repository
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Repository.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Repository";
        };

        return Repository;
    })();

    documentation.Installation = (function() {

        /**
         * Properties of an Installation.
         * @memberof documentation
         * @interface IInstallation
         * @property {string|null} [id] Installation id
         * @property {string|null} [account_login] Installation account_login
         * @property {string|null} [account_type] Installation account_type
         * @property {Array.<string>|null} [permissions] Installation permissions
         * @property {Array.<string>|null} [events] Installation events
         * @property {google.protobuf.ITimestamp|null} [created_at] Installation created_at
         */

        /**
         * Constructs a new Installation.
         * @memberof documentation
         * @classdesc Represents an Installation.
         * @implements IInstallation
         * @constructor
         * @param {documentation.IInstallation=} [properties] Properties to set
         */
        function Installation(properties) {
            this.permissions = [];
            this.events = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Installation id.
         * @member {string} id
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.id = "";

        /**
         * Installation account_login.
         * @member {string} account_login
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.account_login = "";

        /**
         * Installation account_type.
         * @member {string} account_type
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.account_type = "";

        /**
         * Installation permissions.
         * @member {Array.<string>} permissions
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.permissions = $util.emptyArray;

        /**
         * Installation events.
         * @member {Array.<string>} events
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.events = $util.emptyArray;

        /**
         * Installation created_at.
         * @member {google.protobuf.ITimestamp|null|undefined} created_at
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.created_at = null;

        /**
         * Creates a new Installation instance using the specified properties.
         * @function create
         * @memberof documentation.Installation
         * @static
         * @param {documentation.IInstallation=} [properties] Properties to set
         * @returns {documentation.Installation} Installation instance
         */
        Installation.create = function create(properties) {
            return new Installation(properties);
        };

        /**
         * Encodes the specified Installation message. Does not implicitly {@link documentation.Installation.verify|verify} messages.
         * @function encode
         * @memberof documentation.Installation
         * @static
         * @param {documentation.IInstallation} message Installation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Installation.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.account_login != null && Object.hasOwnProperty.call(message, "account_login"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.account_login);
            if (message.account_type != null && Object.hasOwnProperty.call(message, "account_type"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.account_type);
            if (message.permissions != null && message.permissions.length)
                for (var i = 0; i < message.permissions.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.permissions[i]);
            if (message.events != null && message.events.length)
                for (var i = 0; i < message.events.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.events[i]);
            if (message.created_at != null && Object.hasOwnProperty.call(message, "created_at"))
                $root.google.protobuf.Timestamp.encode(message.created_at, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified Installation message, length delimited. Does not implicitly {@link documentation.Installation.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Installation
         * @static
         * @param {documentation.IInstallation} message Installation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Installation.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an Installation message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Installation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Installation} Installation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Installation.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Installation();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.account_login = reader.string();
                        break;
                    }
                case 3: {
                        message.account_type = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.permissions && message.permissions.length))
                            message.permissions = [];
                        message.permissions.push(reader.string());
                        break;
                    }
                case 5: {
                        if (!(message.events && message.events.length))
                            message.events = [];
                        message.events.push(reader.string());
                        break;
                    }
                case 6: {
                        message.created_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an Installation message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Installation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Installation} Installation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Installation.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Installation message.
         * @function verify
         * @memberof documentation.Installation
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Installation.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.account_login != null && message.hasOwnProperty("account_login"))
                if (!$util.isString(message.account_login))
                    return "account_login: string expected";
            if (message.account_type != null && message.hasOwnProperty("account_type"))
                if (!$util.isString(message.account_type))
                    return "account_type: string expected";
            if (message.permissions != null && message.hasOwnProperty("permissions")) {
                if (!Array.isArray(message.permissions))
                    return "permissions: array expected";
                for (var i = 0; i < message.permissions.length; ++i)
                    if (!$util.isString(message.permissions[i]))
                        return "permissions: string[] expected";
            }
            if (message.events != null && message.hasOwnProperty("events")) {
                if (!Array.isArray(message.events))
                    return "events: array expected";
                for (var i = 0; i < message.events.length; ++i)
                    if (!$util.isString(message.events[i]))
                        return "events: string[] expected";
            }
            if (message.created_at != null && message.hasOwnProperty("created_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.created_at);
                if (error)
                    return "created_at." + error;
            }
            return null;
        };

        /**
         * Creates an Installation message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Installation
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Installation} Installation
         */
        Installation.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.Installation)
                return object;
            var message = new $root.documentation.Installation();
            if (object.id != null)
                message.id = String(object.id);
            if (object.account_login != null)
                message.account_login = String(object.account_login);
            if (object.account_type != null)
                message.account_type = String(object.account_type);
            if (object.permissions) {
                if (!Array.isArray(object.permissions))
                    throw TypeError(".documentation.Installation.permissions: array expected");
                message.permissions = [];
                for (var i = 0; i < object.permissions.length; ++i)
                    message.permissions[i] = String(object.permissions[i]);
            }
            if (object.events) {
                if (!Array.isArray(object.events))
                    throw TypeError(".documentation.Installation.events: array expected");
                message.events = [];
                for (var i = 0; i < object.events.length; ++i)
                    message.events[i] = String(object.events[i]);
            }
            if (object.created_at != null) {
                if (typeof object.created_at !== "object")
                    throw TypeError(".documentation.Installation.created_at: object expected");
                message.created_at = $root.google.protobuf.Timestamp.fromObject(object.created_at);
            }
            return message;
        };

        /**
         * Creates a plain object from an Installation message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Installation
         * @static
         * @param {documentation.Installation} message Installation
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Installation.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.permissions = [];
                object.events = [];
            }
            if (options.defaults) {
                object.id = "";
                object.account_login = "";
                object.account_type = "";
                object.created_at = null;
            }
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.account_login != null && message.hasOwnProperty("account_login"))
                object.account_login = message.account_login;
            if (message.account_type != null && message.hasOwnProperty("account_type"))
                object.account_type = message.account_type;
            if (message.permissions && message.permissions.length) {
                object.permissions = [];
                for (var j = 0; j < message.permissions.length; ++j)
                    object.permissions[j] = message.permissions[j];
            }
            if (message.events && message.events.length) {
                object.events = [];
                for (var j = 0; j < message.events.length; ++j)
                    object.events[j] = message.events[j];
            }
            if (message.created_at != null && message.hasOwnProperty("created_at"))
                object.created_at = $root.google.protobuf.Timestamp.toObject(message.created_at, options);
            return object;
        };

        /**
         * Converts this Installation to JSON.
         * @function toJSON
         * @memberof documentation.Installation
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Installation.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Installation
         * @function getTypeUrl
         * @memberof documentation.Installation
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Installation.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Installation";
        };

        return Installation;
    })();

    documentation.User = (function() {

        /**
         * Properties of a User.
         * @memberof documentation
         * @interface IUser
         * @property {string|null} [login] User login
         * @property {string|null} [id] User id
         * @property {string|null} [avatar_url] User avatar_url
         * @property {string|null} [name] User name
         * @property {string|null} [email] User email
         */

        /**
         * Constructs a new User.
         * @memberof documentation
         * @classdesc Represents a User.
         * @implements IUser
         * @constructor
         * @param {documentation.IUser=} [properties] Properties to set
         */
        function User(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * User login.
         * @member {string} login
         * @memberof documentation.User
         * @instance
         */
        User.prototype.login = "";

        /**
         * User id.
         * @member {string} id
         * @memberof documentation.User
         * @instance
         */
        User.prototype.id = "";

        /**
         * User avatar_url.
         * @member {string} avatar_url
         * @memberof documentation.User
         * @instance
         */
        User.prototype.avatar_url = "";

        /**
         * User name.
         * @member {string|null|undefined} name
         * @memberof documentation.User
         * @instance
         */
        User.prototype.name = null;

        /**
         * User email.
         * @member {string|null|undefined} email
         * @memberof documentation.User
         * @instance
         */
        User.prototype.email = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(User.prototype, "_name", {
            get: $util.oneOfGetter($oneOfFields = ["name"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(User.prototype, "_email", {
            get: $util.oneOfGetter($oneOfFields = ["email"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new User instance using the specified properties.
         * @function create
         * @memberof documentation.User
         * @static
         * @param {documentation.IUser=} [properties] Properties to set
         * @returns {documentation.User} User instance
         */
        User.create = function create(properties) {
            return new User(properties);
        };

        /**
         * Encodes the specified User message. Does not implicitly {@link documentation.User.verify|verify} messages.
         * @function encode
         * @memberof documentation.User
         * @static
         * @param {documentation.IUser} message User message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        User.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.login != null && Object.hasOwnProperty.call(message, "login"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.login);
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.id);
            if (message.avatar_url != null && Object.hasOwnProperty.call(message, "avatar_url"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.avatar_url);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.email != null && Object.hasOwnProperty.call(message, "email"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.email);
            return writer;
        };

        /**
         * Encodes the specified User message, length delimited. Does not implicitly {@link documentation.User.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.User
         * @static
         * @param {documentation.IUser} message User message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        User.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a User message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.User
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.User} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        User.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.User();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.login = reader.string();
                        break;
                    }
                case 2: {
                        message.id = reader.string();
                        break;
                    }
                case 3: {
                        message.avatar_url = reader.string();
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        message.email = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a User message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.User
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.User} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        User.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a User message.
         * @function verify
         * @memberof documentation.User
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        User.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.login != null && message.hasOwnProperty("login"))
                if (!$util.isString(message.login))
                    return "login: string expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.avatar_url != null && message.hasOwnProperty("avatar_url"))
                if (!$util.isString(message.avatar_url))
                    return "avatar_url: string expected";
            if (message.name != null && message.hasOwnProperty("name")) {
                properties._name = 1;
                if (!$util.isString(message.name))
                    return "name: string expected";
            }
            if (message.email != null && message.hasOwnProperty("email")) {
                properties._email = 1;
                if (!$util.isString(message.email))
                    return "email: string expected";
            }
            return null;
        };

        /**
         * Creates a User message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.User
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.User} User
         */
        User.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.User)
                return object;
            var message = new $root.documentation.User();
            if (object.login != null)
                message.login = String(object.login);
            if (object.id != null)
                message.id = String(object.id);
            if (object.avatar_url != null)
                message.avatar_url = String(object.avatar_url);
            if (object.name != null)
                message.name = String(object.name);
            if (object.email != null)
                message.email = String(object.email);
            return message;
        };

        /**
         * Creates a plain object from a User message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.User
         * @static
         * @param {documentation.User} message User
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        User.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.login = "";
                object.id = "";
                object.avatar_url = "";
            }
            if (message.login != null && message.hasOwnProperty("login"))
                object.login = message.login;
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.avatar_url != null && message.hasOwnProperty("avatar_url"))
                object.avatar_url = message.avatar_url;
            if (message.name != null && message.hasOwnProperty("name")) {
                object.name = message.name;
                if (options.oneofs)
                    object._name = "name";
            }
            if (message.email != null && message.hasOwnProperty("email")) {
                object.email = message.email;
                if (options.oneofs)
                    object._email = "email";
            }
            return object;
        };

        /**
         * Converts this User to JSON.
         * @function toJSON
         * @memberof documentation.User
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        User.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for User
         * @function getTypeUrl
         * @memberof documentation.User
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        User.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.User";
        };

        return User;
    })();

    documentation.Commit = (function() {

        /**
         * Properties of a Commit.
         * @memberof documentation
         * @interface ICommit
         * @property {string|null} [sha] Commit sha
         * @property {string|null} [message] Commit message
         * @property {documentation.IUser|null} [author] Commit author
         * @property {documentation.IUser|null} [committer] Commit committer
         * @property {google.protobuf.ITimestamp|null} [timestamp] Commit timestamp
         * @property {string|null} [url] Commit url
         * @property {Array.<string>|null} [parents] Commit parents
         */

        /**
         * Constructs a new Commit.
         * @memberof documentation
         * @classdesc Represents a Commit.
         * @implements ICommit
         * @constructor
         * @param {documentation.ICommit=} [properties] Properties to set
         */
        function Commit(properties) {
            this.parents = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Commit sha.
         * @member {string} sha
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.sha = "";

        /**
         * Commit message.
         * @member {string} message
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.message = "";

        /**
         * Commit author.
         * @member {documentation.IUser|null|undefined} author
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.author = null;

        /**
         * Commit committer.
         * @member {documentation.IUser|null|undefined} committer
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.committer = null;

        /**
         * Commit timestamp.
         * @member {google.protobuf.ITimestamp|null|undefined} timestamp
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.timestamp = null;

        /**
         * Commit url.
         * @member {string} url
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.url = "";

        /**
         * Commit parents.
         * @member {Array.<string>} parents
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.parents = $util.emptyArray;

        /**
         * Creates a new Commit instance using the specified properties.
         * @function create
         * @memberof documentation.Commit
         * @static
         * @param {documentation.ICommit=} [properties] Properties to set
         * @returns {documentation.Commit} Commit instance
         */
        Commit.create = function create(properties) {
            return new Commit(properties);
        };

        /**
         * Encodes the specified Commit message. Does not implicitly {@link documentation.Commit.verify|verify} messages.
         * @function encode
         * @memberof documentation.Commit
         * @static
         * @param {documentation.ICommit} message Commit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Commit.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.sha);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.author != null && Object.hasOwnProperty.call(message, "author"))
                $root.documentation.User.encode(message.author, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.committer != null && Object.hasOwnProperty.call(message, "committer"))
                $root.documentation.User.encode(message.committer, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                $root.google.protobuf.Timestamp.encode(message.timestamp, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.url);
            if (message.parents != null && message.parents.length)
                for (var i = 0; i < message.parents.length; ++i)
                    writer.uint32(/* id 7, wireType 2 =*/58).string(message.parents[i]);
            return writer;
        };

        /**
         * Encodes the specified Commit message, length delimited. Does not implicitly {@link documentation.Commit.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Commit
         * @static
         * @param {documentation.ICommit} message Commit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Commit.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Commit message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Commit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Commit} Commit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Commit.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Commit();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sha = reader.string();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                case 3: {
                        message.author = $root.documentation.User.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        message.committer = $root.documentation.User.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        message.timestamp = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.url = reader.string();
                        break;
                    }
                case 7: {
                        if (!(message.parents && message.parents.length))
                            message.parents = [];
                        message.parents.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Commit message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Commit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Commit} Commit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Commit.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Commit message.
         * @function verify
         * @memberof documentation.Commit
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Commit.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.sha != null && message.hasOwnProperty("sha"))
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.author != null && message.hasOwnProperty("author")) {
                var error = $root.documentation.User.verify(message.author);
                if (error)
                    return "author." + error;
            }
            if (message.committer != null && message.hasOwnProperty("committer")) {
                var error = $root.documentation.User.verify(message.committer);
                if (error)
                    return "committer." + error;
            }
            if (message.timestamp != null && message.hasOwnProperty("timestamp")) {
                var error = $root.google.protobuf.Timestamp.verify(message.timestamp);
                if (error)
                    return "timestamp." + error;
            }
            if (message.url != null && message.hasOwnProperty("url"))
                if (!$util.isString(message.url))
                    return "url: string expected";
            if (message.parents != null && message.hasOwnProperty("parents")) {
                if (!Array.isArray(message.parents))
                    return "parents: array expected";
                for (var i = 0; i < message.parents.length; ++i)
                    if (!$util.isString(message.parents[i]))
                        return "parents: string[] expected";
            }
            return null;
        };

        /**
         * Creates a Commit message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Commit
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Commit} Commit
         */
        Commit.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.Commit)
                return object;
            var message = new $root.documentation.Commit();
            if (object.sha != null)
                message.sha = String(object.sha);
            if (object.message != null)
                message.message = String(object.message);
            if (object.author != null) {
                if (typeof object.author !== "object")
                    throw TypeError(".documentation.Commit.author: object expected");
                message.author = $root.documentation.User.fromObject(object.author);
            }
            if (object.committer != null) {
                if (typeof object.committer !== "object")
                    throw TypeError(".documentation.Commit.committer: object expected");
                message.committer = $root.documentation.User.fromObject(object.committer);
            }
            if (object.timestamp != null) {
                if (typeof object.timestamp !== "object")
                    throw TypeError(".documentation.Commit.timestamp: object expected");
                message.timestamp = $root.google.protobuf.Timestamp.fromObject(object.timestamp);
            }
            if (object.url != null)
                message.url = String(object.url);
            if (object.parents) {
                if (!Array.isArray(object.parents))
                    throw TypeError(".documentation.Commit.parents: array expected");
                message.parents = [];
                for (var i = 0; i < object.parents.length; ++i)
                    message.parents[i] = String(object.parents[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a Commit message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Commit
         * @static
         * @param {documentation.Commit} message Commit
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Commit.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.parents = [];
            if (options.defaults) {
                object.sha = "";
                object.message = "";
                object.author = null;
                object.committer = null;
                object.timestamp = null;
                object.url = "";
            }
            if (message.sha != null && message.hasOwnProperty("sha"))
                object.sha = message.sha;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            if (message.author != null && message.hasOwnProperty("author"))
                object.author = $root.documentation.User.toObject(message.author, options);
            if (message.committer != null && message.hasOwnProperty("committer"))
                object.committer = $root.documentation.User.toObject(message.committer, options);
            if (message.timestamp != null && message.hasOwnProperty("timestamp"))
                object.timestamp = $root.google.protobuf.Timestamp.toObject(message.timestamp, options);
            if (message.url != null && message.hasOwnProperty("url"))
                object.url = message.url;
            if (message.parents && message.parents.length) {
                object.parents = [];
                for (var j = 0; j < message.parents.length; ++j)
                    object.parents[j] = message.parents[j];
            }
            return object;
        };

        /**
         * Converts this Commit to JSON.
         * @function toJSON
         * @memberof documentation.Commit
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Commit.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Commit
         * @function getTypeUrl
         * @memberof documentation.Commit
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Commit.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Commit";
        };

        return Commit;
    })();

    /**
     * ChangeStatus enum.
     * @name documentation.ChangeStatus
     * @enum {number}
     * @property {number} ADDED=0 ADDED value
     * @property {number} MODIFIED=1 MODIFIED value
     * @property {number} DELETED=2 DELETED value
     * @property {number} RENAMED=3 RENAMED value
     */
    documentation.ChangeStatus = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ADDED"] = 0;
        values[valuesById[1] = "MODIFIED"] = 1;
        values[valuesById[2] = "DELETED"] = 2;
        values[valuesById[3] = "RENAMED"] = 3;
        return values;
    })();

    documentation.FileChange = (function() {

        /**
         * Properties of a FileChange.
         * @memberof documentation
         * @interface IFileChange
         * @property {string|null} [filename] FileChange filename
         * @property {documentation.FileChange.ChangeStatus|null} [status] FileChange status
         * @property {string|null} [previous_filename] FileChange previous_filename
         * @property {number|null} [additions] FileChange additions
         * @property {number|null} [deletions] FileChange deletions
         * @property {string|null} [patch] FileChange patch
         */

        /**
         * Constructs a new FileChange.
         * @memberof documentation
         * @classdesc Represents a FileChange.
         * @implements IFileChange
         * @constructor
         * @param {documentation.IFileChange=} [properties] Properties to set
         */
        function FileChange(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileChange filename.
         * @member {string} filename
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.filename = "";

        /**
         * FileChange status.
         * @member {documentation.FileChange.ChangeStatus} status
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.status = 0;

        /**
         * FileChange previous_filename.
         * @member {string|null|undefined} previous_filename
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.previous_filename = null;

        /**
         * FileChange additions.
         * @member {number} additions
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.additions = 0;

        /**
         * FileChange deletions.
         * @member {number} deletions
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.deletions = 0;

        /**
         * FileChange patch.
         * @member {string} patch
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.patch = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileChange.prototype, "_previous_filename", {
            get: $util.oneOfGetter($oneOfFields = ["previous_filename"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileChange instance using the specified properties.
         * @function create
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.IFileChange=} [properties] Properties to set
         * @returns {documentation.FileChange} FileChange instance
         */
        FileChange.create = function create(properties) {
            return new FileChange(properties);
        };

        /**
         * Encodes the specified FileChange message. Does not implicitly {@link documentation.FileChange.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.IFileChange} message FileChange message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileChange.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.filename != null && Object.hasOwnProperty.call(message, "filename"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.filename);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.status);
            if (message.previous_filename != null && Object.hasOwnProperty.call(message, "previous_filename"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.previous_filename);
            if (message.additions != null && Object.hasOwnProperty.call(message, "additions"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.additions);
            if (message.deletions != null && Object.hasOwnProperty.call(message, "deletions"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.deletions);
            if (message.patch != null && Object.hasOwnProperty.call(message, "patch"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.patch);
            return writer;
        };

        /**
         * Encodes the specified FileChange message, length delimited. Does not implicitly {@link documentation.FileChange.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.IFileChange} message FileChange message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileChange.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileChange message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileChange
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileChange} FileChange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileChange.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileChange();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.filename = reader.string();
                        break;
                    }
                case 2: {
                        message.status = reader.int32();
                        break;
                    }
                case 3: {
                        message.previous_filename = reader.string();
                        break;
                    }
                case 4: {
                        message.additions = reader.int32();
                        break;
                    }
                case 5: {
                        message.deletions = reader.int32();
                        break;
                    }
                case 6: {
                        message.patch = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileChange message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileChange
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileChange} FileChange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileChange.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileChange message.
         * @function verify
         * @memberof documentation.FileChange
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileChange.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.filename != null && message.hasOwnProperty("filename"))
                if (!$util.isString(message.filename))
                    return "filename: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            if (message.previous_filename != null && message.hasOwnProperty("previous_filename")) {
                properties._previous_filename = 1;
                if (!$util.isString(message.previous_filename))
                    return "previous_filename: string expected";
            }
            if (message.additions != null && message.hasOwnProperty("additions"))
                if (!$util.isInteger(message.additions))
                    return "additions: integer expected";
            if (message.deletions != null && message.hasOwnProperty("deletions"))
                if (!$util.isInteger(message.deletions))
                    return "deletions: integer expected";
            if (message.patch != null && message.hasOwnProperty("patch"))
                if (!$util.isString(message.patch))
                    return "patch: string expected";
            return null;
        };

        /**
         * Creates a FileChange message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileChange
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileChange} FileChange
         */
        FileChange.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.FileChange)
                return object;
            var message = new $root.documentation.FileChange();
            if (object.filename != null)
                message.filename = String(object.filename);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "ADDED":
            case 0:
                message.status = 0;
                break;
            case "MODIFIED":
            case 1:
                message.status = 1;
                break;
            case "DELETED":
            case 2:
                message.status = 2;
                break;
            case "RENAMED":
            case 3:
                message.status = 3;
                break;
            }
            if (object.previous_filename != null)
                message.previous_filename = String(object.previous_filename);
            if (object.additions != null)
                message.additions = object.additions | 0;
            if (object.deletions != null)
                message.deletions = object.deletions | 0;
            if (object.patch != null)
                message.patch = String(object.patch);
            return message;
        };

        /**
         * Creates a plain object from a FileChange message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.FileChange} message FileChange
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileChange.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.filename = "";
                object.status = options.enums === String ? "ADDED" : 0;
                object.additions = 0;
                object.deletions = 0;
                object.patch = "";
            }
            if (message.filename != null && message.hasOwnProperty("filename"))
                object.filename = message.filename;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.FileChange.ChangeStatus[message.status] === undefined ? message.status : $root.documentation.FileChange.ChangeStatus[message.status] : message.status;
            if (message.previous_filename != null && message.hasOwnProperty("previous_filename")) {
                object.previous_filename = message.previous_filename;
                if (options.oneofs)
                    object._previous_filename = "previous_filename";
            }
            if (message.additions != null && message.hasOwnProperty("additions"))
                object.additions = message.additions;
            if (message.deletions != null && message.hasOwnProperty("deletions"))
                object.deletions = message.deletions;
            if (message.patch != null && message.hasOwnProperty("patch"))
                object.patch = message.patch;
            return object;
        };

        /**
         * Converts this FileChange to JSON.
         * @function toJSON
         * @memberof documentation.FileChange
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileChange.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileChange
         * @function getTypeUrl
         * @memberof documentation.FileChange
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileChange.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileChange";
        };

        /**
         * ChangeStatus enum.
         * @name documentation.FileChange.ChangeStatus
         * @enum {number}
         * @property {number} ADDED=0 ADDED value
         * @property {number} MODIFIED=1 MODIFIED value
         * @property {number} DELETED=2 DELETED value
         * @property {number} RENAMED=3 RENAMED value
         */
        FileChange.ChangeStatus = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "ADDED"] = 0;
            values[valuesById[1] = "MODIFIED"] = 1;
            values[valuesById[2] = "DELETED"] = 2;
            values[valuesById[3] = "RENAMED"] = 3;
            return values;
        })();

        return FileChange;
    })();

    documentation.FileContent = (function() {

        /**
         * Properties of a FileContent.
         * @memberof documentation
         * @interface IFileContent
         * @property {string|null} [path] FileContent path
         * @property {string|null} [name] FileContent name
         * @property {string|null} [content] FileContent content
         * @property {string|null} [encoding] FileContent encoding
         * @property {number|Long|null} [size] FileContent size
         * @property {string|null} [sha] FileContent sha
         */

        /**
         * Constructs a new FileContent.
         * @memberof documentation
         * @classdesc Represents a FileContent.
         * @implements IFileContent
         * @constructor
         * @param {documentation.IFileContent=} [properties] Properties to set
         */
        function FileContent(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileContent path.
         * @member {string} path
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.path = "";

        /**
         * FileContent name.
         * @member {string} name
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.name = "";

        /**
         * FileContent content.
         * @member {string} content
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.content = "";

        /**
         * FileContent encoding.
         * @member {string} encoding
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.encoding = "";

        /**
         * FileContent size.
         * @member {number|Long} size
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.size = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FileContent sha.
         * @member {string} sha
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.sha = "";

        /**
         * Creates a new FileContent instance using the specified properties.
         * @function create
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.IFileContent=} [properties] Properties to set
         * @returns {documentation.FileContent} FileContent instance
         */
        FileContent.create = function create(properties) {
            return new FileContent(properties);
        };

        /**
         * Encodes the specified FileContent message. Does not implicitly {@link documentation.FileContent.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.IFileContent} message FileContent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileContent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.content);
            if (message.encoding != null && Object.hasOwnProperty.call(message, "encoding"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.encoding);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.size);
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.sha);
            return writer;
        };

        /**
         * Encodes the specified FileContent message, length delimited. Does not implicitly {@link documentation.FileContent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.IFileContent} message FileContent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileContent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileContent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileContent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileContent} FileContent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileContent.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileContent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.content = reader.string();
                        break;
                    }
                case 4: {
                        message.encoding = reader.string();
                        break;
                    }
                case 5: {
                        message.size = reader.int64();
                        break;
                    }
                case 6: {
                        message.sha = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileContent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileContent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileContent} FileContent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileContent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileContent message.
         * @function verify
         * @memberof documentation.FileContent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileContent.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                if (!$util.isString(message.encoding))
                    return "encoding: string expected";
            if (message.size != null && message.hasOwnProperty("size"))
                if (!$util.isInteger(message.size) && !(message.size && $util.isInteger(message.size.low) && $util.isInteger(message.size.high)))
                    return "size: integer|Long expected";
            if (message.sha != null && message.hasOwnProperty("sha"))
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            return null;
        };

        /**
         * Creates a FileContent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileContent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileContent} FileContent
         */
        FileContent.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.FileContent)
                return object;
            var message = new $root.documentation.FileContent();
            if (object.path != null)
                message.path = String(object.path);
            if (object.name != null)
                message.name = String(object.name);
            if (object.content != null)
                message.content = String(object.content);
            if (object.encoding != null)
                message.encoding = String(object.encoding);
            if (object.size != null)
                if ($util.Long)
                    (message.size = $util.Long.fromValue(object.size)).unsigned = false;
                else if (typeof object.size === "string")
                    message.size = parseInt(object.size, 10);
                else if (typeof object.size === "number")
                    message.size = object.size;
                else if (typeof object.size === "object")
                    message.size = new $util.LongBits(object.size.low >>> 0, object.size.high >>> 0).toNumber();
            if (object.sha != null)
                message.sha = String(object.sha);
            return message;
        };

        /**
         * Creates a plain object from a FileContent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.FileContent} message FileContent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileContent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.name = "";
                object.content = "";
                object.encoding = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.size = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.size = options.longs === String ? "0" : 0;
                object.sha = "";
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                object.encoding = message.encoding;
            if (message.size != null && message.hasOwnProperty("size"))
                if (typeof message.size === "number")
                    object.size = options.longs === String ? String(message.size) : message.size;
                else
                    object.size = options.longs === String ? $util.Long.prototype.toString.call(message.size) : options.longs === Number ? new $util.LongBits(message.size.low >>> 0, message.size.high >>> 0).toNumber() : message.size;
            if (message.sha != null && message.hasOwnProperty("sha"))
                object.sha = message.sha;
            return object;
        };

        /**
         * Converts this FileContent to JSON.
         * @function toJSON
         * @memberof documentation.FileContent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileContent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileContent
         * @function getTypeUrl
         * @memberof documentation.FileContent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileContent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileContent";
        };

        return FileContent;
    })();

    documentation.ReadmeFile = (function() {

        /**
         * Properties of a ReadmeFile.
         * @memberof documentation
         * @interface IReadmeFile
         * @property {string|null} [path] ReadmeFile path
         * @property {string|null} [content] ReadmeFile content
         * @property {string|null} [language] ReadmeFile language
         * @property {boolean|null} [auto_generated] ReadmeFile auto_generated
         */

        /**
         * Constructs a new ReadmeFile.
         * @memberof documentation
         * @classdesc Represents a ReadmeFile.
         * @implements IReadmeFile
         * @constructor
         * @param {documentation.IReadmeFile=} [properties] Properties to set
         */
        function ReadmeFile(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReadmeFile path.
         * @member {string} path
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.path = "";

        /**
         * ReadmeFile content.
         * @member {string} content
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.content = "";

        /**
         * ReadmeFile language.
         * @member {string} language
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.language = "";

        /**
         * ReadmeFile auto_generated.
         * @member {boolean} auto_generated
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.auto_generated = false;

        /**
         * Creates a new ReadmeFile instance using the specified properties.
         * @function create
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.IReadmeFile=} [properties] Properties to set
         * @returns {documentation.ReadmeFile} ReadmeFile instance
         */
        ReadmeFile.create = function create(properties) {
            return new ReadmeFile(properties);
        };

        /**
         * Encodes the specified ReadmeFile message. Does not implicitly {@link documentation.ReadmeFile.verify|verify} messages.
         * @function encode
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.IReadmeFile} message ReadmeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadmeFile.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.language);
            if (message.auto_generated != null && Object.hasOwnProperty.call(message, "auto_generated"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.auto_generated);
            return writer;
        };

        /**
         * Encodes the specified ReadmeFile message, length delimited. Does not implicitly {@link documentation.ReadmeFile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.IReadmeFile} message ReadmeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadmeFile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ReadmeFile message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ReadmeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ReadmeFile} ReadmeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadmeFile.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ReadmeFile();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.language = reader.string();
                        break;
                    }
                case 4: {
                        message.auto_generated = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ReadmeFile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ReadmeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ReadmeFile} ReadmeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadmeFile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ReadmeFile message.
         * @function verify
         * @memberof documentation.ReadmeFile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ReadmeFile.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.language != null && message.hasOwnProperty("language"))
                if (!$util.isString(message.language))
                    return "language: string expected";
            if (message.auto_generated != null && message.hasOwnProperty("auto_generated"))
                if (typeof message.auto_generated !== "boolean")
                    return "auto_generated: boolean expected";
            return null;
        };

        /**
         * Creates a ReadmeFile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ReadmeFile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ReadmeFile} ReadmeFile
         */
        ReadmeFile.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.ReadmeFile)
                return object;
            var message = new $root.documentation.ReadmeFile();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            if (object.language != null)
                message.language = String(object.language);
            if (object.auto_generated != null)
                message.auto_generated = Boolean(object.auto_generated);
            return message;
        };

        /**
         * Creates a plain object from a ReadmeFile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.ReadmeFile} message ReadmeFile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ReadmeFile.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.language = "";
                object.auto_generated = false;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.language != null && message.hasOwnProperty("language"))
                object.language = message.language;
            if (message.auto_generated != null && message.hasOwnProperty("auto_generated"))
                object.auto_generated = message.auto_generated;
            return object;
        };

        /**
         * Converts this ReadmeFile to JSON.
         * @function toJSON
         * @memberof documentation.ReadmeFile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ReadmeFile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ReadmeFile
         * @function getTypeUrl
         * @memberof documentation.ReadmeFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ReadmeFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ReadmeFile";
        };

        return ReadmeFile;
    })();

    documentation.PackageInfo = (function() {

        /**
         * Properties of a PackageInfo.
         * @memberof documentation
         * @interface IPackageInfo
         * @property {Object.<string,string>|null} [dependencies] PackageInfo dependencies
         * @property {Object.<string,string>|null} [dev_dependencies] PackageInfo dev_dependencies
         * @property {Array.<string>|null} [scripts] PackageInfo scripts
         * @property {string|null} [name] PackageInfo name
         * @property {string|null} [version] PackageInfo version
         * @property {string|null} [description] PackageInfo description
         * @property {string|null} [main] PackageInfo main
         * @property {string|null} [license] PackageInfo license
         * @property {Array.<string>|null} [keywords] PackageInfo keywords
         */

        /**
         * Constructs a new PackageInfo.
         * @memberof documentation
         * @classdesc Represents a PackageInfo.
         * @implements IPackageInfo
         * @constructor
         * @param {documentation.IPackageInfo=} [properties] Properties to set
         */
        function PackageInfo(properties) {
            this.dependencies = {};
            this.dev_dependencies = {};
            this.scripts = [];
            this.keywords = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PackageInfo dependencies.
         * @member {Object.<string,string>} dependencies
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.dependencies = $util.emptyObject;

        /**
         * PackageInfo dev_dependencies.
         * @member {Object.<string,string>} dev_dependencies
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.dev_dependencies = $util.emptyObject;

        /**
         * PackageInfo scripts.
         * @member {Array.<string>} scripts
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.scripts = $util.emptyArray;

        /**
         * PackageInfo name.
         * @member {string} name
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.name = "";

        /**
         * PackageInfo version.
         * @member {string} version
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.version = "";

        /**
         * PackageInfo description.
         * @member {string} description
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.description = "";

        /**
         * PackageInfo main.
         * @member {string} main
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.main = "";

        /**
         * PackageInfo license.
         * @member {string} license
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.license = "";

        /**
         * PackageInfo keywords.
         * @member {Array.<string>} keywords
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.keywords = $util.emptyArray;

        /**
         * Creates a new PackageInfo instance using the specified properties.
         * @function create
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.IPackageInfo=} [properties] Properties to set
         * @returns {documentation.PackageInfo} PackageInfo instance
         */
        PackageInfo.create = function create(properties) {
            return new PackageInfo(properties);
        };

        /**
         * Encodes the specified PackageInfo message. Does not implicitly {@link documentation.PackageInfo.verify|verify} messages.
         * @function encode
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.IPackageInfo} message PackageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.dependencies != null && Object.hasOwnProperty.call(message, "dependencies"))
                for (var keys = Object.keys(message.dependencies), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 1, wireType 2 =*/10).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.dependencies[keys[i]]).ldelim();
            if (message.dev_dependencies != null && Object.hasOwnProperty.call(message, "dev_dependencies"))
                for (var keys = Object.keys(message.dev_dependencies), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.dev_dependencies[keys[i]]).ldelim();
            if (message.scripts != null && message.scripts.length)
                for (var i = 0; i < message.scripts.length; ++i)
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.scripts[i]);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.version);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.description);
            if (message.main != null && Object.hasOwnProperty.call(message, "main"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.main);
            if (message.license != null && Object.hasOwnProperty.call(message, "license"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.license);
            if (message.keywords != null && message.keywords.length)
                for (var i = 0; i < message.keywords.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).string(message.keywords[i]);
            return writer;
        };

        /**
         * Encodes the specified PackageInfo message, length delimited. Does not implicitly {@link documentation.PackageInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.IPackageInfo} message PackageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PackageInfo message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.PackageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.PackageInfo} PackageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageInfo.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.PackageInfo(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (message.dependencies === $util.emptyObject)
                            message.dependencies = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.dependencies[key] = value;
                        break;
                    }
                case 2: {
                        if (message.dev_dependencies === $util.emptyObject)
                            message.dev_dependencies = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.dev_dependencies[key] = value;
                        break;
                    }
                case 3: {
                        if (!(message.scripts && message.scripts.length))
                            message.scripts = [];
                        message.scripts.push(reader.string());
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        message.version = reader.string();
                        break;
                    }
                case 6: {
                        message.description = reader.string();
                        break;
                    }
                case 7: {
                        message.main = reader.string();
                        break;
                    }
                case 8: {
                        message.license = reader.string();
                        break;
                    }
                case 9: {
                        if (!(message.keywords && message.keywords.length))
                            message.keywords = [];
                        message.keywords.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PackageInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.PackageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.PackageInfo} PackageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PackageInfo message.
         * @function verify
         * @memberof documentation.PackageInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PackageInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.dependencies != null && message.hasOwnProperty("dependencies")) {
                if (!$util.isObject(message.dependencies))
                    return "dependencies: object expected";
                var key = Object.keys(message.dependencies);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.dependencies[key[i]]))
                        return "dependencies: string{k:string} expected";
            }
            if (message.dev_dependencies != null && message.hasOwnProperty("dev_dependencies")) {
                if (!$util.isObject(message.dev_dependencies))
                    return "dev_dependencies: object expected";
                var key = Object.keys(message.dev_dependencies);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.dev_dependencies[key[i]]))
                        return "dev_dependencies: string{k:string} expected";
            }
            if (message.scripts != null && message.hasOwnProperty("scripts")) {
                if (!Array.isArray(message.scripts))
                    return "scripts: array expected";
                for (var i = 0; i < message.scripts.length; ++i)
                    if (!$util.isString(message.scripts[i]))
                        return "scripts: string[] expected";
            }
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.version != null && message.hasOwnProperty("version"))
                if (!$util.isString(message.version))
                    return "version: string expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.main != null && message.hasOwnProperty("main"))
                if (!$util.isString(message.main))
                    return "main: string expected";
            if (message.license != null && message.hasOwnProperty("license"))
                if (!$util.isString(message.license))
                    return "license: string expected";
            if (message.keywords != null && message.hasOwnProperty("keywords")) {
                if (!Array.isArray(message.keywords))
                    return "keywords: array expected";
                for (var i = 0; i < message.keywords.length; ++i)
                    if (!$util.isString(message.keywords[i]))
                        return "keywords: string[] expected";
            }
            return null;
        };

        /**
         * Creates a PackageInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.PackageInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.PackageInfo} PackageInfo
         */
        PackageInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.PackageInfo)
                return object;
            var message = new $root.documentation.PackageInfo();
            if (object.dependencies) {
                if (typeof object.dependencies !== "object")
                    throw TypeError(".documentation.PackageInfo.dependencies: object expected");
                message.dependencies = {};
                for (var keys = Object.keys(object.dependencies), i = 0; i < keys.length; ++i)
                    message.dependencies[keys[i]] = String(object.dependencies[keys[i]]);
            }
            if (object.dev_dependencies) {
                if (typeof object.dev_dependencies !== "object")
                    throw TypeError(".documentation.PackageInfo.dev_dependencies: object expected");
                message.dev_dependencies = {};
                for (var keys = Object.keys(object.dev_dependencies), i = 0; i < keys.length; ++i)
                    message.dev_dependencies[keys[i]] = String(object.dev_dependencies[keys[i]]);
            }
            if (object.scripts) {
                if (!Array.isArray(object.scripts))
                    throw TypeError(".documentation.PackageInfo.scripts: array expected");
                message.scripts = [];
                for (var i = 0; i < object.scripts.length; ++i)
                    message.scripts[i] = String(object.scripts[i]);
            }
            if (object.name != null)
                message.name = String(object.name);
            if (object.version != null)
                message.version = String(object.version);
            if (object.description != null)
                message.description = String(object.description);
            if (object.main != null)
                message.main = String(object.main);
            if (object.license != null)
                message.license = String(object.license);
            if (object.keywords) {
                if (!Array.isArray(object.keywords))
                    throw TypeError(".documentation.PackageInfo.keywords: array expected");
                message.keywords = [];
                for (var i = 0; i < object.keywords.length; ++i)
                    message.keywords[i] = String(object.keywords[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a PackageInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.PackageInfo} message PackageInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PackageInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.scripts = [];
                object.keywords = [];
            }
            if (options.objects || options.defaults) {
                object.dependencies = {};
                object.dev_dependencies = {};
            }
            if (options.defaults) {
                object.name = "";
                object.version = "";
                object.description = "";
                object.main = "";
                object.license = "";
            }
            var keys2;
            if (message.dependencies && (keys2 = Object.keys(message.dependencies)).length) {
                object.dependencies = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.dependencies[keys2[j]] = message.dependencies[keys2[j]];
            }
            if (message.dev_dependencies && (keys2 = Object.keys(message.dev_dependencies)).length) {
                object.dev_dependencies = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.dev_dependencies[keys2[j]] = message.dev_dependencies[keys2[j]];
            }
            if (message.scripts && message.scripts.length) {
                object.scripts = [];
                for (var j = 0; j < message.scripts.length; ++j)
                    object.scripts[j] = message.scripts[j];
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.version != null && message.hasOwnProperty("version"))
                object.version = message.version;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.main != null && message.hasOwnProperty("main"))
                object.main = message.main;
            if (message.license != null && message.hasOwnProperty("license"))
                object.license = message.license;
            if (message.keywords && message.keywords.length) {
                object.keywords = [];
                for (var j = 0; j < message.keywords.length; ++j)
                    object.keywords[j] = message.keywords[j];
            }
            return object;
        };

        /**
         * Converts this PackageInfo to JSON.
         * @function toJSON
         * @memberof documentation.PackageInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PackageInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PackageInfo
         * @function getTypeUrl
         * @memberof documentation.PackageInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PackageInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.PackageInfo";
        };

        return PackageInfo;
    })();

    documentation.FileStructure = (function() {

        /**
         * Properties of a FileStructure.
         * @memberof documentation
         * @interface IFileStructure
         * @property {string|null} [path] FileStructure path
         * @property {documentation.FileStructure.FileType|null} [type] FileStructure type
         * @property {number|Long|null} [size] FileStructure size
         * @property {string|null} [sha] FileStructure sha
         * @property {string|null} [language] FileStructure language
         * @property {Array.<documentation.IFileStructure>|null} [children] FileStructure children
         */

        /**
         * Constructs a new FileStructure.
         * @memberof documentation
         * @classdesc Represents a FileStructure.
         * @implements IFileStructure
         * @constructor
         * @param {documentation.IFileStructure=} [properties] Properties to set
         */
        function FileStructure(properties) {
            this.children = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileStructure path.
         * @member {string} path
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.path = "";

        /**
         * FileStructure type.
         * @member {documentation.FileStructure.FileType} type
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.type = 0;

        /**
         * FileStructure size.
         * @member {number|Long|null|undefined} size
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.size = null;

        /**
         * FileStructure sha.
         * @member {string|null|undefined} sha
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.sha = null;

        /**
         * FileStructure language.
         * @member {string|null|undefined} language
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.language = null;

        /**
         * FileStructure children.
         * @member {Array.<documentation.IFileStructure>} children
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.children = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileStructure.prototype, "_size", {
            get: $util.oneOfGetter($oneOfFields = ["size"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileStructure.prototype, "_sha", {
            get: $util.oneOfGetter($oneOfFields = ["sha"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileStructure.prototype, "_language", {
            get: $util.oneOfGetter($oneOfFields = ["language"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileStructure instance using the specified properties.
         * @function create
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.IFileStructure=} [properties] Properties to set
         * @returns {documentation.FileStructure} FileStructure instance
         */
        FileStructure.create = function create(properties) {
            return new FileStructure(properties);
        };

        /**
         * Encodes the specified FileStructure message. Does not implicitly {@link documentation.FileStructure.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.IFileStructure} message FileStructure message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileStructure.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.size);
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.sha);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.language);
            if (message.children != null && message.children.length)
                for (var i = 0; i < message.children.length; ++i)
                    $root.documentation.FileStructure.encode(message.children[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FileStructure message, length delimited. Does not implicitly {@link documentation.FileStructure.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.IFileStructure} message FileStructure message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileStructure.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileStructure message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileStructure
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileStructure} FileStructure
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileStructure.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileStructure();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.type = reader.int32();
                        break;
                    }
                case 3: {
                        message.size = reader.int64();
                        break;
                    }
                case 4: {
                        message.sha = reader.string();
                        break;
                    }
                case 5: {
                        message.language = reader.string();
                        break;
                    }
                case 6: {
                        if (!(message.children && message.children.length))
                            message.children = [];
                        message.children.push($root.documentation.FileStructure.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileStructure message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileStructure
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileStructure} FileStructure
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileStructure.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileStructure message.
         * @function verify
         * @memberof documentation.FileStructure
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileStructure.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.type != null && message.hasOwnProperty("type"))
                switch (message.type) {
                default:
                    return "type: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.size != null && message.hasOwnProperty("size")) {
                properties._size = 1;
                if (!$util.isInteger(message.size) && !(message.size && $util.isInteger(message.size.low) && $util.isInteger(message.size.high)))
                    return "size: integer|Long expected";
            }
            if (message.sha != null && message.hasOwnProperty("sha")) {
                properties._sha = 1;
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                properties._language = 1;
                if (!$util.isString(message.language))
                    return "language: string expected";
            }
            if (message.children != null && message.hasOwnProperty("children")) {
                if (!Array.isArray(message.children))
                    return "children: array expected";
                for (var i = 0; i < message.children.length; ++i) {
                    var error = $root.documentation.FileStructure.verify(message.children[i]);
                    if (error)
                        return "children." + error;
                }
            }
            return null;
        };

        /**
         * Creates a FileStructure message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileStructure
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileStructure} FileStructure
         */
        FileStructure.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.FileStructure)
                return object;
            var message = new $root.documentation.FileStructure();
            if (object.path != null)
                message.path = String(object.path);
            switch (object.type) {
            default:
                if (typeof object.type === "number") {
                    message.type = object.type;
                    break;
                }
                break;
            case "DIRECTORY":
            case 0:
                message.type = 0;
                break;
            case "FILE":
            case 1:
                message.type = 1;
                break;
            case "SYMLINK":
            case 2:
                message.type = 2;
                break;
            }
            if (object.size != null)
                if ($util.Long)
                    (message.size = $util.Long.fromValue(object.size)).unsigned = false;
                else if (typeof object.size === "string")
                    message.size = parseInt(object.size, 10);
                else if (typeof object.size === "number")
                    message.size = object.size;
                else if (typeof object.size === "object")
                    message.size = new $util.LongBits(object.size.low >>> 0, object.size.high >>> 0).toNumber();
            if (object.sha != null)
                message.sha = String(object.sha);
            if (object.language != null)
                message.language = String(object.language);
            if (object.children) {
                if (!Array.isArray(object.children))
                    throw TypeError(".documentation.FileStructure.children: array expected");
                message.children = [];
                for (var i = 0; i < object.children.length; ++i) {
                    if (typeof object.children[i] !== "object")
                        throw TypeError(".documentation.FileStructure.children: object expected");
                    message.children[i] = $root.documentation.FileStructure.fromObject(object.children[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a FileStructure message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.FileStructure} message FileStructure
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileStructure.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.children = [];
            if (options.defaults) {
                object.path = "";
                object.type = options.enums === String ? "DIRECTORY" : 0;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = options.enums === String ? $root.documentation.FileStructure.FileType[message.type] === undefined ? message.type : $root.documentation.FileStructure.FileType[message.type] : message.type;
            if (message.size != null && message.hasOwnProperty("size")) {
                if (typeof message.size === "number")
                    object.size = options.longs === String ? String(message.size) : message.size;
                else
                    object.size = options.longs === String ? $util.Long.prototype.toString.call(message.size) : options.longs === Number ? new $util.LongBits(message.size.low >>> 0, message.size.high >>> 0).toNumber() : message.size;
                if (options.oneofs)
                    object._size = "size";
            }
            if (message.sha != null && message.hasOwnProperty("sha")) {
                object.sha = message.sha;
                if (options.oneofs)
                    object._sha = "sha";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                object.language = message.language;
                if (options.oneofs)
                    object._language = "language";
            }
            if (message.children && message.children.length) {
                object.children = [];
                for (var j = 0; j < message.children.length; ++j)
                    object.children[j] = $root.documentation.FileStructure.toObject(message.children[j], options);
            }
            return object;
        };

        /**
         * Converts this FileStructure to JSON.
         * @function toJSON
         * @memberof documentation.FileStructure
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileStructure.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileStructure
         * @function getTypeUrl
         * @memberof documentation.FileStructure
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileStructure.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileStructure";
        };

        /**
         * FileType enum.
         * @name documentation.FileStructure.FileType
         * @enum {number}
         * @property {number} DIRECTORY=0 DIRECTORY value
         * @property {number} FILE=1 FILE value
         * @property {number} SYMLINK=2 SYMLINK value
         */
        FileStructure.FileType = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "DIRECTORY"] = 0;
            values[valuesById[1] = "FILE"] = 1;
            values[valuesById[2] = "SYMLINK"] = 2;
            return values;
        })();

        return FileStructure;
    })();

    /**
     * OutputFormat enum.
     * @name documentation.OutputFormat
     * @enum {number}
     * @property {number} MARKDOWN=0 MARKDOWN value
     * @property {number} ASCIIDOC=1 ASCIIDOC value
     * @property {number} RESTRUCTURED_TEXT=2 RESTRUCTURED_TEXT value
     * @property {number} HTML=3 HTML value
     * @property {number} PDF=4 PDF value
     * @property {number} MERMAID=5 MERMAID value
     * @property {number} PLANTUML=6 PLANTUML value
     * @property {number} YAML=7 YAML value
     * @property {number} CODE=8 CODE value
     */
    documentation.OutputFormat = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "MARKDOWN"] = 0;
        values[valuesById[1] = "ASCIIDOC"] = 1;
        values[valuesById[2] = "RESTRUCTURED_TEXT"] = 2;
        values[valuesById[3] = "HTML"] = 3;
        values[valuesById[4] = "PDF"] = 4;
        values[valuesById[5] = "MERMAID"] = 5;
        values[valuesById[6] = "PLANTUML"] = 6;
        values[valuesById[7] = "YAML"] = 7;
        values[valuesById[8] = "CODE"] = 8;
        return values;
    })();

    /**
     * DocumentationType enum.
     * @name documentation.DocumentationType
     * @enum {number}
     * @property {number} README=0 README value
     * @property {number} API_REFERENCE=1 API_REFERENCE value
     * @property {number} DIAGRAM=2 DIAGRAM value
     * @property {number} CHANGELOG=3 CHANGELOG value
     * @property {number} CODE_FILE=4 CODE_FILE value
     */
    documentation.DocumentationType = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "README"] = 0;
        values[valuesById[1] = "API_REFERENCE"] = 1;
        values[valuesById[2] = "DIAGRAM"] = 2;
        values[valuesById[3] = "CHANGELOG"] = 3;
        values[valuesById[4] = "CODE_FILE"] = 4;
        return values;
    })();

    /**
     * TaskType enum.
     * @name documentation.TaskType
     * @enum {number}
     * @property {number} UNKNOWN_TASK=0 UNKNOWN_TASK value
     * @property {number} INITIALIZE=1 INITIALIZE value
     * @property {number} UPDATE=2 UPDATE value
     * @property {number} REGENERATE=3 REGENERATE value
     * @property {number} VALIDATE=4 VALIDATE value
     * @property {number} REPARSE=5 REPARSE value
     * @property {number} DELETE=6 DELETE value
     */
    documentation.TaskType = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "UNKNOWN_TASK"] = 0;
        values[valuesById[1] = "INITIALIZE"] = 1;
        values[valuesById[2] = "UPDATE"] = 2;
        values[valuesById[3] = "REGENERATE"] = 3;
        values[valuesById[4] = "VALIDATE"] = 4;
        values[valuesById[5] = "REPARSE"] = 5;
        values[valuesById[6] = "DELETE"] = 6;
        return values;
    })();

    documentation.TaskMetadata = (function() {

        /**
         * Properties of a TaskMetadata.
         * @memberof documentation
         * @interface ITaskMetadata
         * @property {string|null} [task_id] TaskMetadata task_id
         * @property {string|null} [correlation_id] TaskMetadata correlation_id
         * @property {documentation.TaskType|null} [task_type] TaskMetadata task_type
         * @property {string|null} [source_service] TaskMetadata source_service
         * @property {google.protobuf.ITimestamp|null} [created_at] TaskMetadata created_at
         * @property {google.protobuf.ITimestamp|null} [scheduled_for] TaskMetadata scheduled_for
         * @property {number|null} [priority] TaskMetadata priority
         * @property {Object.<string,string>|null} [labels] TaskMetadata labels
         */

        /**
         * Constructs a new TaskMetadata.
         * @memberof documentation
         * @classdesc Represents a TaskMetadata.
         * @implements ITaskMetadata
         * @constructor
         * @param {documentation.ITaskMetadata=} [properties] Properties to set
         */
        function TaskMetadata(properties) {
            this.labels = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskMetadata task_id.
         * @member {string} task_id
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.task_id = "";

        /**
         * TaskMetadata correlation_id.
         * @member {string} correlation_id
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.correlation_id = "";

        /**
         * TaskMetadata task_type.
         * @member {documentation.TaskType} task_type
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.task_type = 0;

        /**
         * TaskMetadata source_service.
         * @member {string} source_service
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.source_service = "";

        /**
         * TaskMetadata created_at.
         * @member {google.protobuf.ITimestamp|null|undefined} created_at
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.created_at = null;

        /**
         * TaskMetadata scheduled_for.
         * @member {google.protobuf.ITimestamp|null|undefined} scheduled_for
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.scheduled_for = null;

        /**
         * TaskMetadata priority.
         * @member {number} priority
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.priority = 0;

        /**
         * TaskMetadata labels.
         * @member {Object.<string,string>} labels
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.labels = $util.emptyObject;

        /**
         * Creates a new TaskMetadata instance using the specified properties.
         * @function create
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.ITaskMetadata=} [properties] Properties to set
         * @returns {documentation.TaskMetadata} TaskMetadata instance
         */
        TaskMetadata.create = function create(properties) {
            return new TaskMetadata(properties);
        };

        /**
         * Encodes the specified TaskMetadata message. Does not implicitly {@link documentation.TaskMetadata.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.ITaskMetadata} message TaskMetadata message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskMetadata.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.correlation_id != null && Object.hasOwnProperty.call(message, "correlation_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlation_id);
            if (message.task_type != null && Object.hasOwnProperty.call(message, "task_type"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.task_type);
            if (message.source_service != null && Object.hasOwnProperty.call(message, "source_service"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.source_service);
            if (message.created_at != null && Object.hasOwnProperty.call(message, "created_at"))
                $root.google.protobuf.Timestamp.encode(message.created_at, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.scheduled_for != null && Object.hasOwnProperty.call(message, "scheduled_for"))
                $root.google.protobuf.Timestamp.encode(message.scheduled_for, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.priority != null && Object.hasOwnProperty.call(message, "priority"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.priority);
            if (message.labels != null && Object.hasOwnProperty.call(message, "labels"))
                for (var keys = Object.keys(message.labels), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.labels[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TaskMetadata message, length delimited. Does not implicitly {@link documentation.TaskMetadata.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.ITaskMetadata} message TaskMetadata message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskMetadata.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskMetadata message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskMetadata
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskMetadata} TaskMetadata
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskMetadata.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskMetadata(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.correlation_id = reader.string();
                        break;
                    }
                case 3: {
                        message.task_type = reader.int32();
                        break;
                    }
                case 4: {
                        message.source_service = reader.string();
                        break;
                    }
                case 5: {
                        message.created_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.scheduled_for = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 7: {
                        message.priority = reader.int32();
                        break;
                    }
                case 8: {
                        if (message.labels === $util.emptyObject)
                            message.labels = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.labels[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskMetadata message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskMetadata
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskMetadata} TaskMetadata
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskMetadata.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskMetadata message.
         * @function verify
         * @memberof documentation.TaskMetadata
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskMetadata.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                if (!$util.isString(message.correlation_id))
                    return "correlation_id: string expected";
            if (message.task_type != null && message.hasOwnProperty("task_type"))
                switch (message.task_type) {
                default:
                    return "task_type: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                    break;
                }
            if (message.source_service != null && message.hasOwnProperty("source_service"))
                if (!$util.isString(message.source_service))
                    return "source_service: string expected";
            if (message.created_at != null && message.hasOwnProperty("created_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.created_at);
                if (error)
                    return "created_at." + error;
            }
            if (message.scheduled_for != null && message.hasOwnProperty("scheduled_for")) {
                var error = $root.google.protobuf.Timestamp.verify(message.scheduled_for);
                if (error)
                    return "scheduled_for." + error;
            }
            if (message.priority != null && message.hasOwnProperty("priority"))
                if (!$util.isInteger(message.priority))
                    return "priority: integer expected";
            if (message.labels != null && message.hasOwnProperty("labels")) {
                if (!$util.isObject(message.labels))
                    return "labels: object expected";
                var key = Object.keys(message.labels);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.labels[key[i]]))
                        return "labels: string{k:string} expected";
            }
            return null;
        };

        /**
         * Creates a TaskMetadata message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskMetadata
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskMetadata} TaskMetadata
         */
        TaskMetadata.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.TaskMetadata)
                return object;
            var message = new $root.documentation.TaskMetadata();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.correlation_id != null)
                message.correlation_id = String(object.correlation_id);
            switch (object.task_type) {
            default:
                if (typeof object.task_type === "number") {
                    message.task_type = object.task_type;
                    break;
                }
                break;
            case "UNKNOWN_TASK":
            case 0:
                message.task_type = 0;
                break;
            case "INITIALIZE":
            case 1:
                message.task_type = 1;
                break;
            case "UPDATE":
            case 2:
                message.task_type = 2;
                break;
            case "REGENERATE":
            case 3:
                message.task_type = 3;
                break;
            case "VALIDATE":
            case 4:
                message.task_type = 4;
                break;
            case "REPARSE":
            case 5:
                message.task_type = 5;
                break;
            case "DELETE":
            case 6:
                message.task_type = 6;
                break;
            }
            if (object.source_service != null)
                message.source_service = String(object.source_service);
            if (object.created_at != null) {
                if (typeof object.created_at !== "object")
                    throw TypeError(".documentation.TaskMetadata.created_at: object expected");
                message.created_at = $root.google.protobuf.Timestamp.fromObject(object.created_at);
            }
            if (object.scheduled_for != null) {
                if (typeof object.scheduled_for !== "object")
                    throw TypeError(".documentation.TaskMetadata.scheduled_for: object expected");
                message.scheduled_for = $root.google.protobuf.Timestamp.fromObject(object.scheduled_for);
            }
            if (object.priority != null)
                message.priority = object.priority | 0;
            if (object.labels) {
                if (typeof object.labels !== "object")
                    throw TypeError(".documentation.TaskMetadata.labels: object expected");
                message.labels = {};
                for (var keys = Object.keys(object.labels), i = 0; i < keys.length; ++i)
                    message.labels[keys[i]] = String(object.labels[keys[i]]);
            }
            return message;
        };

        /**
         * Creates a plain object from a TaskMetadata message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.TaskMetadata} message TaskMetadata
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskMetadata.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.objects || options.defaults)
                object.labels = {};
            if (options.defaults) {
                object.task_id = "";
                object.correlation_id = "";
                object.task_type = options.enums === String ? "UNKNOWN_TASK" : 0;
                object.source_service = "";
                object.created_at = null;
                object.scheduled_for = null;
                object.priority = 0;
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                object.correlation_id = message.correlation_id;
            if (message.task_type != null && message.hasOwnProperty("task_type"))
                object.task_type = options.enums === String ? $root.documentation.TaskType[message.task_type] === undefined ? message.task_type : $root.documentation.TaskType[message.task_type] : message.task_type;
            if (message.source_service != null && message.hasOwnProperty("source_service"))
                object.source_service = message.source_service;
            if (message.created_at != null && message.hasOwnProperty("created_at"))
                object.created_at = $root.google.protobuf.Timestamp.toObject(message.created_at, options);
            if (message.scheduled_for != null && message.hasOwnProperty("scheduled_for"))
                object.scheduled_for = $root.google.protobuf.Timestamp.toObject(message.scheduled_for, options);
            if (message.priority != null && message.hasOwnProperty("priority"))
                object.priority = message.priority;
            var keys2;
            if (message.labels && (keys2 = Object.keys(message.labels)).length) {
                object.labels = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.labels[keys2[j]] = message.labels[keys2[j]];
            }
            return object;
        };

        /**
         * Converts this TaskMetadata to JSON.
         * @function toJSON
         * @memberof documentation.TaskMetadata
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskMetadata.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskMetadata
         * @function getTypeUrl
         * @memberof documentation.TaskMetadata
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskMetadata.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskMetadata";
        };

        return TaskMetadata;
    })();

    documentation.InitializeTask = (function() {

        /**
         * Properties of an InitializeTask.
         * @memberof documentation
         * @interface IInitializeTask
         * @property {documentation.ITaskMetadata|null} [metadata] InitializeTask metadata
         * @property {documentation.IInstallation|null} [installation] InitializeTask installation
         * @property {documentation.IRepository|null} [repository] InitializeTask repository
         * @property {Array.<documentation.IFileStructure>|null} [structure] InitializeTask structure
         * @property {Array.<documentation.IFileContent>|null} [key_files] InitializeTask key_files
         * @property {Array.<documentation.IFileContent>|null} [sample_files] InitializeTask sample_files
         * @property {documentation.IPackageInfo|null} [package_info] InitializeTask package_info
         * @property {string|null} [config_id] InitializeTask config_id
         */

        /**
         * Constructs a new InitializeTask.
         * @memberof documentation
         * @classdesc Represents an InitializeTask.
         * @implements IInitializeTask
         * @constructor
         * @param {documentation.IInitializeTask=} [properties] Properties to set
         */
        function InitializeTask(properties) {
            this.structure = [];
            this.key_files = [];
            this.sample_files = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitializeTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.metadata = null;

        /**
         * InitializeTask installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.installation = null;

        /**
         * InitializeTask repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.repository = null;

        /**
         * InitializeTask structure.
         * @member {Array.<documentation.IFileStructure>} structure
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.structure = $util.emptyArray;

        /**
         * InitializeTask key_files.
         * @member {Array.<documentation.IFileContent>} key_files
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.key_files = $util.emptyArray;

        /**
         * InitializeTask sample_files.
         * @member {Array.<documentation.IFileContent>} sample_files
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.sample_files = $util.emptyArray;

        /**
         * InitializeTask package_info.
         * @member {documentation.IPackageInfo|null|undefined} package_info
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.package_info = null;

        /**
         * InitializeTask config_id.
         * @member {string|null|undefined} config_id
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.config_id = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(InitializeTask.prototype, "_config_id", {
            get: $util.oneOfGetter($oneOfFields = ["config_id"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new InitializeTask instance using the specified properties.
         * @function create
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.IInitializeTask=} [properties] Properties to set
         * @returns {documentation.InitializeTask} InitializeTask instance
         */
        InitializeTask.create = function create(properties) {
            return new InitializeTask(properties);
        };

        /**
         * Encodes the specified InitializeTask message. Does not implicitly {@link documentation.InitializeTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.IInitializeTask} message InitializeTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.structure != null && message.structure.length)
                for (var i = 0; i < message.structure.length; ++i)
                    $root.documentation.FileStructure.encode(message.structure[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.key_files != null && message.key_files.length)
                for (var i = 0; i < message.key_files.length; ++i)
                    $root.documentation.FileContent.encode(message.key_files[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.sample_files != null && message.sample_files.length)
                for (var i = 0; i < message.sample_files.length; ++i)
                    $root.documentation.FileContent.encode(message.sample_files[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.package_info != null && Object.hasOwnProperty.call(message, "package_info"))
                $root.documentation.PackageInfo.encode(message.package_info, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.config_id != null && Object.hasOwnProperty.call(message, "config_id"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.config_id);
            return writer;
        };

        /**
         * Encodes the specified InitializeTask message, length delimited. Does not implicitly {@link documentation.InitializeTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.IInitializeTask} message InitializeTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitializeTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitializeTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitializeTask} InitializeTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeTask.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitializeTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32());
                        break;
                    }
                case 3: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        if (!(message.structure && message.structure.length))
                            message.structure = [];
                        message.structure.push($root.documentation.FileStructure.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        if (!(message.key_files && message.key_files.length))
                            message.key_files = [];
                        message.key_files.push($root.documentation.FileContent.decode(reader, reader.uint32()));
                        break;
                    }
                case 6: {
                        if (!(message.sample_files && message.sample_files.length))
                            message.sample_files = [];
                        message.sample_files.push($root.documentation.FileContent.decode(reader, reader.uint32()));
                        break;
                    }
                case 7: {
                        message.package_info = $root.documentation.PackageInfo.decode(reader, reader.uint32());
                        break;
                    }
                case 8: {
                        message.config_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitializeTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitializeTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitializeTask} InitializeTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitializeTask message.
         * @function verify
         * @memberof documentation.InitializeTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitializeTask.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata);
                if (error)
                    return "metadata." + error;
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.structure != null && message.hasOwnProperty("structure")) {
                if (!Array.isArray(message.structure))
                    return "structure: array expected";
                for (var i = 0; i < message.structure.length; ++i) {
                    var error = $root.documentation.FileStructure.verify(message.structure[i]);
                    if (error)
                        return "structure." + error;
                }
            }
            if (message.key_files != null && message.hasOwnProperty("key_files")) {
                if (!Array.isArray(message.key_files))
                    return "key_files: array expected";
                for (var i = 0; i < message.key_files.length; ++i) {
                    var error = $root.documentation.FileContent.verify(message.key_files[i]);
                    if (error)
                        return "key_files." + error;
                }
            }
            if (message.sample_files != null && message.hasOwnProperty("sample_files")) {
                if (!Array.isArray(message.sample_files))
                    return "sample_files: array expected";
                for (var i = 0; i < message.sample_files.length; ++i) {
                    var error = $root.documentation.FileContent.verify(message.sample_files[i]);
                    if (error)
                        return "sample_files." + error;
                }
            }
            if (message.package_info != null && message.hasOwnProperty("package_info")) {
                var error = $root.documentation.PackageInfo.verify(message.package_info);
                if (error)
                    return "package_info." + error;
            }
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                properties._config_id = 1;
                if (!$util.isString(message.config_id))
                    return "config_id: string expected";
            }
            return null;
        };

        /**
         * Creates an InitializeTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitializeTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitializeTask} InitializeTask
         */
        InitializeTask.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.InitializeTask)
                return object;
            var message = new $root.documentation.InitializeTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.InitializeTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata);
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.InitializeTask.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.InitializeTask.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.structure) {
                if (!Array.isArray(object.structure))
                    throw TypeError(".documentation.InitializeTask.structure: array expected");
                message.structure = [];
                for (var i = 0; i < object.structure.length; ++i) {
                    if (typeof object.structure[i] !== "object")
                        throw TypeError(".documentation.InitializeTask.structure: object expected");
                    message.structure[i] = $root.documentation.FileStructure.fromObject(object.structure[i]);
                }
            }
            if (object.key_files) {
                if (!Array.isArray(object.key_files))
                    throw TypeError(".documentation.InitializeTask.key_files: array expected");
                message.key_files = [];
                for (var i = 0; i < object.key_files.length; ++i) {
                    if (typeof object.key_files[i] !== "object")
                        throw TypeError(".documentation.InitializeTask.key_files: object expected");
                    message.key_files[i] = $root.documentation.FileContent.fromObject(object.key_files[i]);
                }
            }
            if (object.sample_files) {
                if (!Array.isArray(object.sample_files))
                    throw TypeError(".documentation.InitializeTask.sample_files: array expected");
                message.sample_files = [];
                for (var i = 0; i < object.sample_files.length; ++i) {
                    if (typeof object.sample_files[i] !== "object")
                        throw TypeError(".documentation.InitializeTask.sample_files: object expected");
                    message.sample_files[i] = $root.documentation.FileContent.fromObject(object.sample_files[i]);
                }
            }
            if (object.package_info != null) {
                if (typeof object.package_info !== "object")
                    throw TypeError(".documentation.InitializeTask.package_info: object expected");
                message.package_info = $root.documentation.PackageInfo.fromObject(object.package_info);
            }
            if (object.config_id != null)
                message.config_id = String(object.config_id);
            return message;
        };

        /**
         * Creates a plain object from an InitializeTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.InitializeTask} message InitializeTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitializeTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.structure = [];
                object.key_files = [];
                object.sample_files = [];
            }
            if (options.defaults) {
                object.metadata = null;
                object.installation = null;
                object.repository = null;
                object.package_info = null;
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.structure && message.structure.length) {
                object.structure = [];
                for (var j = 0; j < message.structure.length; ++j)
                    object.structure[j] = $root.documentation.FileStructure.toObject(message.structure[j], options);
            }
            if (message.key_files && message.key_files.length) {
                object.key_files = [];
                for (var j = 0; j < message.key_files.length; ++j)
                    object.key_files[j] = $root.documentation.FileContent.toObject(message.key_files[j], options);
            }
            if (message.sample_files && message.sample_files.length) {
                object.sample_files = [];
                for (var j = 0; j < message.sample_files.length; ++j)
                    object.sample_files[j] = $root.documentation.FileContent.toObject(message.sample_files[j], options);
            }
            if (message.package_info != null && message.hasOwnProperty("package_info"))
                object.package_info = $root.documentation.PackageInfo.toObject(message.package_info, options);
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                object.config_id = message.config_id;
                if (options.oneofs)
                    object._config_id = "config_id";
            }
            return object;
        };

        /**
         * Converts this InitializeTask to JSON.
         * @function toJSON
         * @memberof documentation.InitializeTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitializeTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitializeTask
         * @function getTypeUrl
         * @memberof documentation.InitializeTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitializeTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitializeTask";
        };

        return InitializeTask;
    })();

    documentation.UpdateTask = (function() {

        /**
         * Properties of an UpdateTask.
         * @memberof documentation
         * @interface IUpdateTask
         * @property {documentation.ITaskMetadata|null} [metadata] UpdateTask metadata
         * @property {documentation.IInstallation|null} [installation] UpdateTask installation
         * @property {documentation.IRepository|null} [repository] UpdateTask repository
         * @property {Array.<documentation.ICommit>|null} [commits] UpdateTask commits
         * @property {Array.<documentation.IFileChange>|null} [changed_files] UpdateTask changed_files
         * @property {Object.<string,documentation.IFileContent>|null} [file_contents] UpdateTask file_contents
         * @property {Array.<documentation.IReadmeFile>|null} [current_readme_files] UpdateTask current_readme_files
         * @property {string|null} [config_id] UpdateTask config_id
         * @property {string|null} [pr_review_body] UpdateTask pr_review_body
         */

        /**
         * Constructs a new UpdateTask.
         * @memberof documentation
         * @classdesc Represents an UpdateTask.
         * @implements IUpdateTask
         * @constructor
         * @param {documentation.IUpdateTask=} [properties] Properties to set
         */
        function UpdateTask(properties) {
            this.commits = [];
            this.changed_files = [];
            this.file_contents = {};
            this.current_readme_files = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.metadata = null;

        /**
         * UpdateTask installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.installation = null;

        /**
         * UpdateTask repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.repository = null;

        /**
         * UpdateTask commits.
         * @member {Array.<documentation.ICommit>} commits
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.commits = $util.emptyArray;

        /**
         * UpdateTask changed_files.
         * @member {Array.<documentation.IFileChange>} changed_files
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.changed_files = $util.emptyArray;

        /**
         * UpdateTask file_contents.
         * @member {Object.<string,documentation.IFileContent>} file_contents
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.file_contents = $util.emptyObject;

        /**
         * UpdateTask current_readme_files.
         * @member {Array.<documentation.IReadmeFile>} current_readme_files
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.current_readme_files = $util.emptyArray;

        /**
         * UpdateTask config_id.
         * @member {string|null|undefined} config_id
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.config_id = null;

        /**
         * UpdateTask pr_review_body.
         * @member {string|null|undefined} pr_review_body
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.pr_review_body = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(UpdateTask.prototype, "_config_id", {
            get: $util.oneOfGetter($oneOfFields = ["config_id"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(UpdateTask.prototype, "_pr_review_body", {
            get: $util.oneOfGetter($oneOfFields = ["pr_review_body"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new UpdateTask instance using the specified properties.
         * @function create
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.IUpdateTask=} [properties] Properties to set
         * @returns {documentation.UpdateTask} UpdateTask instance
         */
        UpdateTask.create = function create(properties) {
            return new UpdateTask(properties);
        };

        /**
         * Encodes the specified UpdateTask message. Does not implicitly {@link documentation.UpdateTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.IUpdateTask} message UpdateTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.commits != null && message.commits.length)
                for (var i = 0; i < message.commits.length; ++i)
                    $root.documentation.Commit.encode(message.commits[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.changed_files != null && message.changed_files.length)
                for (var i = 0; i < message.changed_files.length; ++i)
                    $root.documentation.FileChange.encode(message.changed_files[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.file_contents != null && Object.hasOwnProperty.call(message, "file_contents"))
                for (var keys = Object.keys(message.file_contents), i = 0; i < keys.length; ++i) {
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]);
                    $root.documentation.FileContent.encode(message.file_contents[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim().ldelim();
                }
            if (message.current_readme_files != null && message.current_readme_files.length)
                for (var i = 0; i < message.current_readme_files.length; ++i)
                    $root.documentation.ReadmeFile.encode(message.current_readme_files[i], writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.config_id != null && Object.hasOwnProperty.call(message, "config_id"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.config_id);
            if (message.pr_review_body != null && Object.hasOwnProperty.call(message, "pr_review_body"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.pr_review_body);
            return writer;
        };

        /**
         * Encodes the specified UpdateTask message, length delimited. Does not implicitly {@link documentation.UpdateTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.IUpdateTask} message UpdateTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.UpdateTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.UpdateTask} UpdateTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateTask.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.UpdateTask(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32());
                        break;
                    }
                case 3: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        if (!(message.commits && message.commits.length))
                            message.commits = [];
                        message.commits.push($root.documentation.Commit.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        if (!(message.changed_files && message.changed_files.length))
                            message.changed_files = [];
                        message.changed_files.push($root.documentation.FileChange.decode(reader, reader.uint32()));
                        break;
                    }
                case 6: {
                        if (message.file_contents === $util.emptyObject)
                            message.file_contents = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = null;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = $root.documentation.FileContent.decode(reader, reader.uint32());
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.file_contents[key] = value;
                        break;
                    }
                case 7: {
                        if (!(message.current_readme_files && message.current_readme_files.length))
                            message.current_readme_files = [];
                        message.current_readme_files.push($root.documentation.ReadmeFile.decode(reader, reader.uint32()));
                        break;
                    }
                case 8: {
                        message.config_id = reader.string();
                        break;
                    }
                case 9: {
                        message.pr_review_body = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.UpdateTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.UpdateTask} UpdateTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateTask message.
         * @function verify
         * @memberof documentation.UpdateTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateTask.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata);
                if (error)
                    return "metadata." + error;
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.commits != null && message.hasOwnProperty("commits")) {
                if (!Array.isArray(message.commits))
                    return "commits: array expected";
                for (var i = 0; i < message.commits.length; ++i) {
                    var error = $root.documentation.Commit.verify(message.commits[i]);
                    if (error)
                        return "commits." + error;
                }
            }
            if (message.changed_files != null && message.hasOwnProperty("changed_files")) {
                if (!Array.isArray(message.changed_files))
                    return "changed_files: array expected";
                for (var i = 0; i < message.changed_files.length; ++i) {
                    var error = $root.documentation.FileChange.verify(message.changed_files[i]);
                    if (error)
                        return "changed_files." + error;
                }
            }
            if (message.file_contents != null && message.hasOwnProperty("file_contents")) {
                if (!$util.isObject(message.file_contents))
                    return "file_contents: object expected";
                var key = Object.keys(message.file_contents);
                for (var i = 0; i < key.length; ++i) {
                    var error = $root.documentation.FileContent.verify(message.file_contents[key[i]]);
                    if (error)
                        return "file_contents." + error;
                }
            }
            if (message.current_readme_files != null && message.hasOwnProperty("current_readme_files")) {
                if (!Array.isArray(message.current_readme_files))
                    return "current_readme_files: array expected";
                for (var i = 0; i < message.current_readme_files.length; ++i) {
                    var error = $root.documentation.ReadmeFile.verify(message.current_readme_files[i]);
                    if (error)
                        return "current_readme_files." + error;
                }
            }
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                properties._config_id = 1;
                if (!$util.isString(message.config_id))
                    return "config_id: string expected";
            }
            if (message.pr_review_body != null && message.hasOwnProperty("pr_review_body")) {
                properties._pr_review_body = 1;
                if (!$util.isString(message.pr_review_body))
                    return "pr_review_body: string expected";
            }
            return null;
        };

        /**
         * Creates an UpdateTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.UpdateTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.UpdateTask} UpdateTask
         */
        UpdateTask.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.UpdateTask)
                return object;
            var message = new $root.documentation.UpdateTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.UpdateTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata);
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.UpdateTask.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.UpdateTask.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.commits) {
                if (!Array.isArray(object.commits))
                    throw TypeError(".documentation.UpdateTask.commits: array expected");
                message.commits = [];
                for (var i = 0; i < object.commits.length; ++i) {
                    if (typeof object.commits[i] !== "object")
                        throw TypeError(".documentation.UpdateTask.commits: object expected");
                    message.commits[i] = $root.documentation.Commit.fromObject(object.commits[i]);
                }
            }
            if (object.changed_files) {
                if (!Array.isArray(object.changed_files))
                    throw TypeError(".documentation.UpdateTask.changed_files: array expected");
                message.changed_files = [];
                for (var i = 0; i < object.changed_files.length; ++i) {
                    if (typeof object.changed_files[i] !== "object")
                        throw TypeError(".documentation.UpdateTask.changed_files: object expected");
                    message.changed_files[i] = $root.documentation.FileChange.fromObject(object.changed_files[i]);
                }
            }
            if (object.file_contents) {
                if (typeof object.file_contents !== "object")
                    throw TypeError(".documentation.UpdateTask.file_contents: object expected");
                message.file_contents = {};
                for (var keys = Object.keys(object.file_contents), i = 0; i < keys.length; ++i) {
                    if (typeof object.file_contents[keys[i]] !== "object")
                        throw TypeError(".documentation.UpdateTask.file_contents: object expected");
                    message.file_contents[keys[i]] = $root.documentation.FileContent.fromObject(object.file_contents[keys[i]]);
                }
            }
            if (object.current_readme_files) {
                if (!Array.isArray(object.current_readme_files))
                    throw TypeError(".documentation.UpdateTask.current_readme_files: array expected");
                message.current_readme_files = [];
                for (var i = 0; i < object.current_readme_files.length; ++i) {
                    if (typeof object.current_readme_files[i] !== "object")
                        throw TypeError(".documentation.UpdateTask.current_readme_files: object expected");
                    message.current_readme_files[i] = $root.documentation.ReadmeFile.fromObject(object.current_readme_files[i]);
                }
            }
            if (object.config_id != null)
                message.config_id = String(object.config_id);
            if (object.pr_review_body != null)
                message.pr_review_body = String(object.pr_review_body);
            return message;
        };

        /**
         * Creates a plain object from an UpdateTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.UpdateTask} message UpdateTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.commits = [];
                object.changed_files = [];
                object.current_readme_files = [];
            }
            if (options.objects || options.defaults)
                object.file_contents = {};
            if (options.defaults) {
                object.metadata = null;
                object.installation = null;
                object.repository = null;
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.commits && message.commits.length) {
                object.commits = [];
                for (var j = 0; j < message.commits.length; ++j)
                    object.commits[j] = $root.documentation.Commit.toObject(message.commits[j], options);
            }
            if (message.changed_files && message.changed_files.length) {
                object.changed_files = [];
                for (var j = 0; j < message.changed_files.length; ++j)
                    object.changed_files[j] = $root.documentation.FileChange.toObject(message.changed_files[j], options);
            }
            var keys2;
            if (message.file_contents && (keys2 = Object.keys(message.file_contents)).length) {
                object.file_contents = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.file_contents[keys2[j]] = $root.documentation.FileContent.toObject(message.file_contents[keys2[j]], options);
            }
            if (message.current_readme_files && message.current_readme_files.length) {
                object.current_readme_files = [];
                for (var j = 0; j < message.current_readme_files.length; ++j)
                    object.current_readme_files[j] = $root.documentation.ReadmeFile.toObject(message.current_readme_files[j], options);
            }
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                object.config_id = message.config_id;
                if (options.oneofs)
                    object._config_id = "config_id";
            }
            if (message.pr_review_body != null && message.hasOwnProperty("pr_review_body")) {
                object.pr_review_body = message.pr_review_body;
                if (options.oneofs)
                    object._pr_review_body = "pr_review_body";
            }
            return object;
        };

        /**
         * Converts this UpdateTask to JSON.
         * @function toJSON
         * @memberof documentation.UpdateTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateTask
         * @function getTypeUrl
         * @memberof documentation.UpdateTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.UpdateTask";
        };

        return UpdateTask;
    })();

    documentation.RepoDelete = (function() {

        /**
         * Properties of a RepoDelete.
         * @memberof documentation
         * @interface IRepoDelete
         * @property {string|null} [repo_id] RepoDelete repo_id
         */

        /**
         * Constructs a new RepoDelete.
         * @memberof documentation
         * @classdesc Represents a RepoDelete.
         * @implements IRepoDelete
         * @constructor
         * @param {documentation.IRepoDelete=} [properties] Properties to set
         */
        function RepoDelete(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepoDelete repo_id.
         * @member {string} repo_id
         * @memberof documentation.RepoDelete
         * @instance
         */
        RepoDelete.prototype.repo_id = "";

        /**
         * Creates a new RepoDelete instance using the specified properties.
         * @function create
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.IRepoDelete=} [properties] Properties to set
         * @returns {documentation.RepoDelete} RepoDelete instance
         */
        RepoDelete.create = function create(properties) {
            return new RepoDelete(properties);
        };

        /**
         * Encodes the specified RepoDelete message. Does not implicitly {@link documentation.RepoDelete.verify|verify} messages.
         * @function encode
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.IRepoDelete} message RepoDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepoDelete.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repo_id != null && Object.hasOwnProperty.call(message, "repo_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.repo_id);
            return writer;
        };

        /**
         * Encodes the specified RepoDelete message, length delimited. Does not implicitly {@link documentation.RepoDelete.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.IRepoDelete} message RepoDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepoDelete.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepoDelete message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.RepoDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.RepoDelete} RepoDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepoDelete.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.RepoDelete();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repo_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepoDelete message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.RepoDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.RepoDelete} RepoDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepoDelete.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepoDelete message.
         * @function verify
         * @memberof documentation.RepoDelete
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepoDelete.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                if (!$util.isString(message.repo_id))
                    return "repo_id: string expected";
            return null;
        };

        /**
         * Creates a RepoDelete message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.RepoDelete
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.RepoDelete} RepoDelete
         */
        RepoDelete.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.RepoDelete)
                return object;
            var message = new $root.documentation.RepoDelete();
            if (object.repo_id != null)
                message.repo_id = String(object.repo_id);
            return message;
        };

        /**
         * Creates a plain object from a RepoDelete message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.RepoDelete} message RepoDelete
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepoDelete.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.repo_id = "";
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                object.repo_id = message.repo_id;
            return object;
        };

        /**
         * Converts this RepoDelete to JSON.
         * @function toJSON
         * @memberof documentation.RepoDelete
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepoDelete.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepoDelete
         * @function getTypeUrl
         * @memberof documentation.RepoDelete
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepoDelete.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.RepoDelete";
        };

        return RepoDelete;
    })();

    documentation.ProjectDelete = (function() {

        /**
         * Properties of a ProjectDelete.
         * @memberof documentation
         * @interface IProjectDelete
         * @property {boolean|null} [delete_project] ProjectDelete delete_project
         */

        /**
         * Constructs a new ProjectDelete.
         * @memberof documentation
         * @classdesc Represents a ProjectDelete.
         * @implements IProjectDelete
         * @constructor
         * @param {documentation.IProjectDelete=} [properties] Properties to set
         */
        function ProjectDelete(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectDelete delete_project.
         * @member {boolean} delete_project
         * @memberof documentation.ProjectDelete
         * @instance
         */
        ProjectDelete.prototype.delete_project = false;

        /**
         * Creates a new ProjectDelete instance using the specified properties.
         * @function create
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.IProjectDelete=} [properties] Properties to set
         * @returns {documentation.ProjectDelete} ProjectDelete instance
         */
        ProjectDelete.create = function create(properties) {
            return new ProjectDelete(properties);
        };

        /**
         * Encodes the specified ProjectDelete message. Does not implicitly {@link documentation.ProjectDelete.verify|verify} messages.
         * @function encode
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.IProjectDelete} message ProjectDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectDelete.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.delete_project != null && Object.hasOwnProperty.call(message, "delete_project"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.delete_project);
            return writer;
        };

        /**
         * Encodes the specified ProjectDelete message, length delimited. Does not implicitly {@link documentation.ProjectDelete.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.IProjectDelete} message ProjectDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectDelete.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectDelete message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ProjectDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ProjectDelete} ProjectDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectDelete.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ProjectDelete();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.delete_project = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectDelete message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ProjectDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ProjectDelete} ProjectDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectDelete.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectDelete message.
         * @function verify
         * @memberof documentation.ProjectDelete
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectDelete.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.delete_project != null && message.hasOwnProperty("delete_project"))
                if (typeof message.delete_project !== "boolean")
                    return "delete_project: boolean expected";
            return null;
        };

        /**
         * Creates a ProjectDelete message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ProjectDelete
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ProjectDelete} ProjectDelete
         */
        ProjectDelete.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.ProjectDelete)
                return object;
            var message = new $root.documentation.ProjectDelete();
            if (object.delete_project != null)
                message.delete_project = Boolean(object.delete_project);
            return message;
        };

        /**
         * Creates a plain object from a ProjectDelete message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.ProjectDelete} message ProjectDelete
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectDelete.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.delete_project = false;
            if (message.delete_project != null && message.hasOwnProperty("delete_project"))
                object.delete_project = message.delete_project;
            return object;
        };

        /**
         * Converts this ProjectDelete to JSON.
         * @function toJSON
         * @memberof documentation.ProjectDelete
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectDelete.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectDelete
         * @function getTypeUrl
         * @memberof documentation.ProjectDelete
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectDelete.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ProjectDelete";
        };

        return ProjectDelete;
    })();

    documentation.DeleteTask = (function() {

        /**
         * Properties of a DeleteTask.
         * @memberof documentation
         * @interface IDeleteTask
         * @property {documentation.ITaskMetadata|null} [metadata] DeleteTask metadata
         * @property {string|null} [project_id] DeleteTask project_id
         * @property {documentation.IRepoDelete|null} [repo] DeleteTask repo
         * @property {documentation.IProjectDelete|null} [project] DeleteTask project
         */

        /**
         * Constructs a new DeleteTask.
         * @memberof documentation
         * @classdesc Represents a DeleteTask.
         * @implements IDeleteTask
         * @constructor
         * @param {documentation.IDeleteTask=} [properties] Properties to set
         */
        function DeleteTask(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DeleteTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.metadata = null;

        /**
         * DeleteTask project_id.
         * @member {string} project_id
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.project_id = "";

        /**
         * DeleteTask repo.
         * @member {documentation.IRepoDelete|null|undefined} repo
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.repo = null;

        /**
         * DeleteTask project.
         * @member {documentation.IProjectDelete|null|undefined} project
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.project = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        /**
         * DeleteTask target.
         * @member {"repo"|"project"|undefined} target
         * @memberof documentation.DeleteTask
         * @instance
         */
        Object.defineProperty(DeleteTask.prototype, "target", {
            get: $util.oneOfGetter($oneOfFields = ["repo", "project"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new DeleteTask instance using the specified properties.
         * @function create
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.IDeleteTask=} [properties] Properties to set
         * @returns {documentation.DeleteTask} DeleteTask instance
         */
        DeleteTask.create = function create(properties) {
            return new DeleteTask(properties);
        };

        /**
         * Encodes the specified DeleteTask message. Does not implicitly {@link documentation.DeleteTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.IDeleteTask} message DeleteTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DeleteTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.project_id != null && Object.hasOwnProperty.call(message, "project_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.project_id);
            if (message.repo != null && Object.hasOwnProperty.call(message, "repo"))
                $root.documentation.RepoDelete.encode(message.repo, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.project != null && Object.hasOwnProperty.call(message, "project"))
                $root.documentation.ProjectDelete.encode(message.project, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DeleteTask message, length delimited. Does not implicitly {@link documentation.DeleteTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.IDeleteTask} message DeleteTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DeleteTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DeleteTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.DeleteTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.DeleteTask} DeleteTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DeleteTask.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.DeleteTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.project_id = reader.string();
                        break;
                    }
                case 3: {
                        message.repo = $root.documentation.RepoDelete.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        message.project = $root.documentation.ProjectDelete.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DeleteTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.DeleteTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.DeleteTask} DeleteTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DeleteTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DeleteTask message.
         * @function verify
         * @memberof documentation.DeleteTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DeleteTask.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata);
                if (error)
                    return "metadata." + error;
            }
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                if (!$util.isString(message.project_id))
                    return "project_id: string expected";
            if (message.repo != null && message.hasOwnProperty("repo")) {
                properties.target = 1;
                {
                    var error = $root.documentation.RepoDelete.verify(message.repo);
                    if (error)
                        return "repo." + error;
                }
            }
            if (message.project != null && message.hasOwnProperty("project")) {
                if (properties.target === 1)
                    return "target: multiple values";
                properties.target = 1;
                {
                    var error = $root.documentation.ProjectDelete.verify(message.project);
                    if (error)
                        return "project." + error;
                }
            }
            return null;
        };

        /**
         * Creates a DeleteTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.DeleteTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.DeleteTask} DeleteTask
         */
        DeleteTask.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.DeleteTask)
                return object;
            var message = new $root.documentation.DeleteTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.DeleteTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata);
            }
            if (object.project_id != null)
                message.project_id = String(object.project_id);
            if (object.repo != null) {
                if (typeof object.repo !== "object")
                    throw TypeError(".documentation.DeleteTask.repo: object expected");
                message.repo = $root.documentation.RepoDelete.fromObject(object.repo);
            }
            if (object.project != null) {
                if (typeof object.project !== "object")
                    throw TypeError(".documentation.DeleteTask.project: object expected");
                message.project = $root.documentation.ProjectDelete.fromObject(object.project);
            }
            return message;
        };

        /**
         * Creates a plain object from a DeleteTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.DeleteTask} message DeleteTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DeleteTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.metadata = null;
                object.project_id = "";
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                object.project_id = message.project_id;
            if (message.repo != null && message.hasOwnProperty("repo")) {
                object.repo = $root.documentation.RepoDelete.toObject(message.repo, options);
                if (options.oneofs)
                    object.target = "repo";
            }
            if (message.project != null && message.hasOwnProperty("project")) {
                object.project = $root.documentation.ProjectDelete.toObject(message.project, options);
                if (options.oneofs)
                    object.target = "project";
            }
            return object;
        };

        /**
         * Converts this DeleteTask to JSON.
         * @function toJSON
         * @memberof documentation.DeleteTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DeleteTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for DeleteTask
         * @function getTypeUrl
         * @memberof documentation.DeleteTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DeleteTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.DeleteTask";
        };

        return DeleteTask;
    })();

    documentation.InitRepository = (function() {

        /**
         * Properties of an InitRepository.
         * @memberof documentation
         * @interface IInitRepository
         * @property {string|null} [repository_id] InitRepository repository_id
         * @property {string|null} [installation_id] InitRepository installation_id
         * @property {string|null} [github_repo_id] InitRepository github_repo_id
         * @property {string|null} [full_name] InitRepository full_name
         * @property {string|null} [default_branch] InitRepository default_branch
         * @property {Object.<string,number>|null} [language_percentages] InitRepository language_percentages
         */

        /**
         * Constructs a new InitRepository.
         * @memberof documentation
         * @classdesc Represents an InitRepository.
         * @implements IInitRepository
         * @constructor
         * @param {documentation.IInitRepository=} [properties] Properties to set
         */
        function InitRepository(properties) {
            this.language_percentages = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitRepository repository_id.
         * @member {string} repository_id
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.repository_id = "";

        /**
         * InitRepository installation_id.
         * @member {string} installation_id
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.installation_id = "";

        /**
         * InitRepository github_repo_id.
         * @member {string} github_repo_id
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.github_repo_id = "";

        /**
         * InitRepository full_name.
         * @member {string} full_name
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.full_name = "";

        /**
         * InitRepository default_branch.
         * @member {string} default_branch
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.default_branch = "";

        /**
         * InitRepository language_percentages.
         * @member {Object.<string,number>} language_percentages
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.language_percentages = $util.emptyObject;

        /**
         * Creates a new InitRepository instance using the specified properties.
         * @function create
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.IInitRepository=} [properties] Properties to set
         * @returns {documentation.InitRepository} InitRepository instance
         */
        InitRepository.create = function create(properties) {
            return new InitRepository(properties);
        };

        /**
         * Encodes the specified InitRepository message. Does not implicitly {@link documentation.InitRepository.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.IInitRepository} message InitRepository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitRepository.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repository_id != null && Object.hasOwnProperty.call(message, "repository_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.repository_id);
            if (message.installation_id != null && Object.hasOwnProperty.call(message, "installation_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.installation_id);
            if (message.github_repo_id != null && Object.hasOwnProperty.call(message, "github_repo_id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.github_repo_id);
            if (message.full_name != null && Object.hasOwnProperty.call(message, "full_name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.full_name);
            if (message.default_branch != null && Object.hasOwnProperty.call(message, "default_branch"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.default_branch);
            if (message.language_percentages != null && Object.hasOwnProperty.call(message, "language_percentages"))
                for (var keys = Object.keys(message.language_percentages), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 1 =*/17).double(message.language_percentages[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified InitRepository message, length delimited. Does not implicitly {@link documentation.InitRepository.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.IInitRepository} message InitRepository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitRepository.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitRepository message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitRepository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitRepository} InitRepository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitRepository.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitRepository(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repository_id = reader.string();
                        break;
                    }
                case 2: {
                        message.installation_id = reader.string();
                        break;
                    }
                case 3: {
                        message.github_repo_id = reader.string();
                        break;
                    }
                case 4: {
                        message.full_name = reader.string();
                        break;
                    }
                case 5: {
                        message.default_branch = reader.string();
                        break;
                    }
                case 6: {
                        if (message.language_percentages === $util.emptyObject)
                            message.language_percentages = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = 0;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.double();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.language_percentages[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitRepository message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitRepository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitRepository} InitRepository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitRepository.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitRepository message.
         * @function verify
         * @memberof documentation.InitRepository
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitRepository.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repository_id != null && message.hasOwnProperty("repository_id"))
                if (!$util.isString(message.repository_id))
                    return "repository_id: string expected";
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                if (!$util.isString(message.installation_id))
                    return "installation_id: string expected";
            if (message.github_repo_id != null && message.hasOwnProperty("github_repo_id"))
                if (!$util.isString(message.github_repo_id))
                    return "github_repo_id: string expected";
            if (message.full_name != null && message.hasOwnProperty("full_name"))
                if (!$util.isString(message.full_name))
                    return "full_name: string expected";
            if (message.default_branch != null && message.hasOwnProperty("default_branch"))
                if (!$util.isString(message.default_branch))
                    return "default_branch: string expected";
            if (message.language_percentages != null && message.hasOwnProperty("language_percentages")) {
                if (!$util.isObject(message.language_percentages))
                    return "language_percentages: object expected";
                var key = Object.keys(message.language_percentages);
                for (var i = 0; i < key.length; ++i)
                    if (typeof message.language_percentages[key[i]] !== "number")
                        return "language_percentages: number{k:string} expected";
            }
            return null;
        };

        /**
         * Creates an InitRepository message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitRepository
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitRepository} InitRepository
         */
        InitRepository.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.InitRepository)
                return object;
            var message = new $root.documentation.InitRepository();
            if (object.repository_id != null)
                message.repository_id = String(object.repository_id);
            if (object.installation_id != null)
                message.installation_id = String(object.installation_id);
            if (object.github_repo_id != null)
                message.github_repo_id = String(object.github_repo_id);
            if (object.full_name != null)
                message.full_name = String(object.full_name);
            if (object.default_branch != null)
                message.default_branch = String(object.default_branch);
            if (object.language_percentages) {
                if (typeof object.language_percentages !== "object")
                    throw TypeError(".documentation.InitRepository.language_percentages: object expected");
                message.language_percentages = {};
                for (var keys = Object.keys(object.language_percentages), i = 0; i < keys.length; ++i)
                    message.language_percentages[keys[i]] = Number(object.language_percentages[keys[i]]);
            }
            return message;
        };

        /**
         * Creates a plain object from an InitRepository message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.InitRepository} message InitRepository
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitRepository.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.objects || options.defaults)
                object.language_percentages = {};
            if (options.defaults) {
                object.repository_id = "";
                object.installation_id = "";
                object.github_repo_id = "";
                object.full_name = "";
                object.default_branch = "";
            }
            if (message.repository_id != null && message.hasOwnProperty("repository_id"))
                object.repository_id = message.repository_id;
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                object.installation_id = message.installation_id;
            if (message.github_repo_id != null && message.hasOwnProperty("github_repo_id"))
                object.github_repo_id = message.github_repo_id;
            if (message.full_name != null && message.hasOwnProperty("full_name"))
                object.full_name = message.full_name;
            if (message.default_branch != null && message.hasOwnProperty("default_branch"))
                object.default_branch = message.default_branch;
            var keys2;
            if (message.language_percentages && (keys2 = Object.keys(message.language_percentages)).length) {
                object.language_percentages = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.language_percentages[keys2[j]] = options.json && !isFinite(message.language_percentages[keys2[j]]) ? String(message.language_percentages[keys2[j]]) : message.language_percentages[keys2[j]];
            }
            return object;
        };

        /**
         * Converts this InitRepository to JSON.
         * @function toJSON
         * @memberof documentation.InitRepository
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitRepository.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitRepository
         * @function getTypeUrl
         * @memberof documentation.InitRepository
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitRepository.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitRepository";
        };

        return InitRepository;
    })();

    documentation.ProjectInitTask = (function() {

        /**
         * Properties of a ProjectInitTask.
         * @memberof documentation
         * @interface IProjectInitTask
         * @property {documentation.ITaskMetadata|null} [metadata] ProjectInitTask metadata
         * @property {string|null} [project_id] ProjectInitTask project_id
         * @property {string|null} [owner_id] ProjectInitTask owner_id
         * @property {string|null} [name] ProjectInitTask name
         * @property {Array.<documentation.IInitRepository>|null} [repos] ProjectInitTask repos
         */

        /**
         * Constructs a new ProjectInitTask.
         * @memberof documentation
         * @classdesc Represents a ProjectInitTask.
         * @implements IProjectInitTask
         * @constructor
         * @param {documentation.IProjectInitTask=} [properties] Properties to set
         */
        function ProjectInitTask(properties) {
            this.repos = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectInitTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.metadata = null;

        /**
         * ProjectInitTask project_id.
         * @member {string} project_id
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.project_id = "";

        /**
         * ProjectInitTask owner_id.
         * @member {string} owner_id
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.owner_id = "";

        /**
         * ProjectInitTask name.
         * @member {string|null|undefined} name
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.name = null;

        /**
         * ProjectInitTask repos.
         * @member {Array.<documentation.IInitRepository>} repos
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.repos = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(ProjectInitTask.prototype, "_name", {
            get: $util.oneOfGetter($oneOfFields = ["name"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ProjectInitTask instance using the specified properties.
         * @function create
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.IProjectInitTask=} [properties] Properties to set
         * @returns {documentation.ProjectInitTask} ProjectInitTask instance
         */
        ProjectInitTask.create = function create(properties) {
            return new ProjectInitTask(properties);
        };

        /**
         * Encodes the specified ProjectInitTask message. Does not implicitly {@link documentation.ProjectInitTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.IProjectInitTask} message ProjectInitTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectInitTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.project_id != null && Object.hasOwnProperty.call(message, "project_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.project_id);
            if (message.owner_id != null && Object.hasOwnProperty.call(message, "owner_id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.owner_id);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.repos != null && message.repos.length)
                for (var i = 0; i < message.repos.length; ++i)
                    $root.documentation.InitRepository.encode(message.repos[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ProjectInitTask message, length delimited. Does not implicitly {@link documentation.ProjectInitTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.IProjectInitTask} message ProjectInitTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectInitTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectInitTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ProjectInitTask} ProjectInitTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectInitTask.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ProjectInitTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.project_id = reader.string();
                        break;
                    }
                case 3: {
                        message.owner_id = reader.string();
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        if (!(message.repos && message.repos.length))
                            message.repos = [];
                        message.repos.push($root.documentation.InitRepository.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectInitTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ProjectInitTask} ProjectInitTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectInitTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectInitTask message.
         * @function verify
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectInitTask.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata);
                if (error)
                    return "metadata." + error;
            }
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                if (!$util.isString(message.project_id))
                    return "project_id: string expected";
            if (message.owner_id != null && message.hasOwnProperty("owner_id"))
                if (!$util.isString(message.owner_id))
                    return "owner_id: string expected";
            if (message.name != null && message.hasOwnProperty("name")) {
                properties._name = 1;
                if (!$util.isString(message.name))
                    return "name: string expected";
            }
            if (message.repos != null && message.hasOwnProperty("repos")) {
                if (!Array.isArray(message.repos))
                    return "repos: array expected";
                for (var i = 0; i < message.repos.length; ++i) {
                    var error = $root.documentation.InitRepository.verify(message.repos[i]);
                    if (error)
                        return "repos." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ProjectInitTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ProjectInitTask} ProjectInitTask
         */
        ProjectInitTask.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.ProjectInitTask)
                return object;
            var message = new $root.documentation.ProjectInitTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.ProjectInitTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata);
            }
            if (object.project_id != null)
                message.project_id = String(object.project_id);
            if (object.owner_id != null)
                message.owner_id = String(object.owner_id);
            if (object.name != null)
                message.name = String(object.name);
            if (object.repos) {
                if (!Array.isArray(object.repos))
                    throw TypeError(".documentation.ProjectInitTask.repos: array expected");
                message.repos = [];
                for (var i = 0; i < object.repos.length; ++i) {
                    if (typeof object.repos[i] !== "object")
                        throw TypeError(".documentation.ProjectInitTask.repos: object expected");
                    message.repos[i] = $root.documentation.InitRepository.fromObject(object.repos[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ProjectInitTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.ProjectInitTask} message ProjectInitTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectInitTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.repos = [];
            if (options.defaults) {
                object.metadata = null;
                object.project_id = "";
                object.owner_id = "";
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                object.project_id = message.project_id;
            if (message.owner_id != null && message.hasOwnProperty("owner_id"))
                object.owner_id = message.owner_id;
            if (message.name != null && message.hasOwnProperty("name")) {
                object.name = message.name;
                if (options.oneofs)
                    object._name = "name";
            }
            if (message.repos && message.repos.length) {
                object.repos = [];
                for (var j = 0; j < message.repos.length; ++j)
                    object.repos[j] = $root.documentation.InitRepository.toObject(message.repos[j], options);
            }
            return object;
        };

        /**
         * Converts this ProjectInitTask to JSON.
         * @function toJSON
         * @memberof documentation.ProjectInitTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectInitTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectInitTask
         * @function getTypeUrl
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectInitTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ProjectInitTask";
        };

        return ProjectInitTask;
    })();

    documentation.TaskWrapper = (function() {

        /**
         * Properties of a TaskWrapper.
         * @memberof documentation
         * @interface ITaskWrapper
         * @property {documentation.IInitializeTask|null} [initialize_task] TaskWrapper initialize_task
         * @property {documentation.IUpdateTask|null} [update_task] TaskWrapper update_task
         * @property {documentation.IProjectInitTask|null} [project_init_task] TaskWrapper project_init_task
         * @property {documentation.IMultiAgentTask|null} [multi_agent_task] TaskWrapper multi_agent_task
         * @property {documentation.IDeleteTask|null} [delete_task] TaskWrapper delete_task
         * @property {number|null} [retry_count] TaskWrapper retry_count
         * @property {google.protobuf.ITimestamp|null} [first_attempt_at] TaskWrapper first_attempt_at
         * @property {string|null} [dead_letter_reason] TaskWrapper dead_letter_reason
         * @property {string|null} [project_id] TaskWrapper project_id
         */

        /**
         * Constructs a new TaskWrapper.
         * @memberof documentation
         * @classdesc Represents a TaskWrapper.
         * @implements ITaskWrapper
         * @constructor
         * @param {documentation.ITaskWrapper=} [properties] Properties to set
         */
        function TaskWrapper(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskWrapper initialize_task.
         * @member {documentation.IInitializeTask|null|undefined} initialize_task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.initialize_task = null;

        /**
         * TaskWrapper update_task.
         * @member {documentation.IUpdateTask|null|undefined} update_task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.update_task = null;

        /**
         * TaskWrapper project_init_task.
         * @member {documentation.IProjectInitTask|null|undefined} project_init_task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.project_init_task = null;

        /**
         * TaskWrapper multi_agent_task.
         * @member {documentation.IMultiAgentTask|null|undefined} multi_agent_task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.multi_agent_task = null;

        /**
         * TaskWrapper delete_task.
         * @member {documentation.IDeleteTask|null|undefined} delete_task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.delete_task = null;

        /**
         * TaskWrapper retry_count.
         * @member {number} retry_count
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.retry_count = 0;

        /**
         * TaskWrapper first_attempt_at.
         * @member {google.protobuf.ITimestamp|null|undefined} first_attempt_at
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.first_attempt_at = null;

        /**
         * TaskWrapper dead_letter_reason.
         * @member {string} dead_letter_reason
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.dead_letter_reason = "";

        /**
         * TaskWrapper project_id.
         * @member {string} project_id
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.project_id = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        /**
         * TaskWrapper task.
         * @member {"initialize_task"|"update_task"|"project_init_task"|"multi_agent_task"|"delete_task"|undefined} task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        Object.defineProperty(TaskWrapper.prototype, "task", {
            get: $util.oneOfGetter($oneOfFields = ["initialize_task", "update_task", "project_init_task", "multi_agent_task", "delete_task"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new TaskWrapper instance using the specified properties.
         * @function create
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.ITaskWrapper=} [properties] Properties to set
         * @returns {documentation.TaskWrapper} TaskWrapper instance
         */
        TaskWrapper.create = function create(properties) {
            return new TaskWrapper(properties);
        };

        /**
         * Encodes the specified TaskWrapper message. Does not implicitly {@link documentation.TaskWrapper.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.ITaskWrapper} message TaskWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskWrapper.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.initialize_task != null && Object.hasOwnProperty.call(message, "initialize_task"))
                $root.documentation.InitializeTask.encode(message.initialize_task, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.update_task != null && Object.hasOwnProperty.call(message, "update_task"))
                $root.documentation.UpdateTask.encode(message.update_task, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.retry_count != null && Object.hasOwnProperty.call(message, "retry_count"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.retry_count);
            if (message.first_attempt_at != null && Object.hasOwnProperty.call(message, "first_attempt_at"))
                $root.google.protobuf.Timestamp.encode(message.first_attempt_at, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.dead_letter_reason != null && Object.hasOwnProperty.call(message, "dead_letter_reason"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.dead_letter_reason);
            if (message.project_init_task != null && Object.hasOwnProperty.call(message, "project_init_task"))
                $root.documentation.ProjectInitTask.encode(message.project_init_task, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.multi_agent_task != null && Object.hasOwnProperty.call(message, "multi_agent_task"))
                $root.documentation.MultiAgentTask.encode(message.multi_agent_task, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.project_id != null && Object.hasOwnProperty.call(message, "project_id"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.project_id);
            if (message.delete_task != null && Object.hasOwnProperty.call(message, "delete_task"))
                $root.documentation.DeleteTask.encode(message.delete_task, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TaskWrapper message, length delimited. Does not implicitly {@link documentation.TaskWrapper.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.ITaskWrapper} message TaskWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskWrapper.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskWrapper message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskWrapper} TaskWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskWrapper.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskWrapper();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.initialize_task = $root.documentation.InitializeTask.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.update_task = $root.documentation.UpdateTask.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.project_init_task = $root.documentation.ProjectInitTask.decode(reader, reader.uint32());
                        break;
                    }
                case 7: {
                        message.multi_agent_task = $root.documentation.MultiAgentTask.decode(reader, reader.uint32());
                        break;
                    }
                case 9: {
                        message.delete_task = $root.documentation.DeleteTask.decode(reader, reader.uint32());
                        break;
                    }
                case 3: {
                        message.retry_count = reader.int32();
                        break;
                    }
                case 4: {
                        message.first_attempt_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        message.dead_letter_reason = reader.string();
                        break;
                    }
                case 8: {
                        message.project_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskWrapper message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskWrapper} TaskWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskWrapper.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskWrapper message.
         * @function verify
         * @memberof documentation.TaskWrapper
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskWrapper.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.initialize_task != null && message.hasOwnProperty("initialize_task")) {
                properties.task = 1;
                {
                    var error = $root.documentation.InitializeTask.verify(message.initialize_task);
                    if (error)
                        return "initialize_task." + error;
                }
            }
            if (message.update_task != null && message.hasOwnProperty("update_task")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.UpdateTask.verify(message.update_task);
                    if (error)
                        return "update_task." + error;
                }
            }
            if (message.project_init_task != null && message.hasOwnProperty("project_init_task")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.ProjectInitTask.verify(message.project_init_task);
                    if (error)
                        return "project_init_task." + error;
                }
            }
            if (message.multi_agent_task != null && message.hasOwnProperty("multi_agent_task")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.MultiAgentTask.verify(message.multi_agent_task);
                    if (error)
                        return "multi_agent_task." + error;
                }
            }
            if (message.delete_task != null && message.hasOwnProperty("delete_task")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.DeleteTask.verify(message.delete_task);
                    if (error)
                        return "delete_task." + error;
                }
            }
            if (message.retry_count != null && message.hasOwnProperty("retry_count"))
                if (!$util.isInteger(message.retry_count))
                    return "retry_count: integer expected";
            if (message.first_attempt_at != null && message.hasOwnProperty("first_attempt_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.first_attempt_at);
                if (error)
                    return "first_attempt_at." + error;
            }
            if (message.dead_letter_reason != null && message.hasOwnProperty("dead_letter_reason"))
                if (!$util.isString(message.dead_letter_reason))
                    return "dead_letter_reason: string expected";
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                if (!$util.isString(message.project_id))
                    return "project_id: string expected";
            return null;
        };

        /**
         * Creates a TaskWrapper message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskWrapper
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskWrapper} TaskWrapper
         */
        TaskWrapper.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.TaskWrapper)
                return object;
            var message = new $root.documentation.TaskWrapper();
            if (object.initialize_task != null) {
                if (typeof object.initialize_task !== "object")
                    throw TypeError(".documentation.TaskWrapper.initialize_task: object expected");
                message.initialize_task = $root.documentation.InitializeTask.fromObject(object.initialize_task);
            }
            if (object.update_task != null) {
                if (typeof object.update_task !== "object")
                    throw TypeError(".documentation.TaskWrapper.update_task: object expected");
                message.update_task = $root.documentation.UpdateTask.fromObject(object.update_task);
            }
            if (object.project_init_task != null) {
                if (typeof object.project_init_task !== "object")
                    throw TypeError(".documentation.TaskWrapper.project_init_task: object expected");
                message.project_init_task = $root.documentation.ProjectInitTask.fromObject(object.project_init_task);
            }
            if (object.multi_agent_task != null) {
                if (typeof object.multi_agent_task !== "object")
                    throw TypeError(".documentation.TaskWrapper.multi_agent_task: object expected");
                message.multi_agent_task = $root.documentation.MultiAgentTask.fromObject(object.multi_agent_task);
            }
            if (object.delete_task != null) {
                if (typeof object.delete_task !== "object")
                    throw TypeError(".documentation.TaskWrapper.delete_task: object expected");
                message.delete_task = $root.documentation.DeleteTask.fromObject(object.delete_task);
            }
            if (object.retry_count != null)
                message.retry_count = object.retry_count | 0;
            if (object.first_attempt_at != null) {
                if (typeof object.first_attempt_at !== "object")
                    throw TypeError(".documentation.TaskWrapper.first_attempt_at: object expected");
                message.first_attempt_at = $root.google.protobuf.Timestamp.fromObject(object.first_attempt_at);
            }
            if (object.dead_letter_reason != null)
                message.dead_letter_reason = String(object.dead_letter_reason);
            if (object.project_id != null)
                message.project_id = String(object.project_id);
            return message;
        };

        /**
         * Creates a plain object from a TaskWrapper message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.TaskWrapper} message TaskWrapper
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskWrapper.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.retry_count = 0;
                object.first_attempt_at = null;
                object.dead_letter_reason = "";
                object.project_id = "";
            }
            if (message.initialize_task != null && message.hasOwnProperty("initialize_task")) {
                object.initialize_task = $root.documentation.InitializeTask.toObject(message.initialize_task, options);
                if (options.oneofs)
                    object.task = "initialize_task";
            }
            if (message.update_task != null && message.hasOwnProperty("update_task")) {
                object.update_task = $root.documentation.UpdateTask.toObject(message.update_task, options);
                if (options.oneofs)
                    object.task = "update_task";
            }
            if (message.retry_count != null && message.hasOwnProperty("retry_count"))
                object.retry_count = message.retry_count;
            if (message.first_attempt_at != null && message.hasOwnProperty("first_attempt_at"))
                object.first_attempt_at = $root.google.protobuf.Timestamp.toObject(message.first_attempt_at, options);
            if (message.dead_letter_reason != null && message.hasOwnProperty("dead_letter_reason"))
                object.dead_letter_reason = message.dead_letter_reason;
            if (message.project_init_task != null && message.hasOwnProperty("project_init_task")) {
                object.project_init_task = $root.documentation.ProjectInitTask.toObject(message.project_init_task, options);
                if (options.oneofs)
                    object.task = "project_init_task";
            }
            if (message.multi_agent_task != null && message.hasOwnProperty("multi_agent_task")) {
                object.multi_agent_task = $root.documentation.MultiAgentTask.toObject(message.multi_agent_task, options);
                if (options.oneofs)
                    object.task = "multi_agent_task";
            }
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                object.project_id = message.project_id;
            if (message.delete_task != null && message.hasOwnProperty("delete_task")) {
                object.delete_task = $root.documentation.DeleteTask.toObject(message.delete_task, options);
                if (options.oneofs)
                    object.task = "delete_task";
            }
            return object;
        };

        /**
         * Converts this TaskWrapper to JSON.
         * @function toJSON
         * @memberof documentation.TaskWrapper
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskWrapper.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskWrapper
         * @function getTypeUrl
         * @memberof documentation.TaskWrapper
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskWrapper.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskWrapper";
        };

        return TaskWrapper;
    })();

    documentation.ValidationFeedback = (function() {

        /**
         * Properties of a ValidationFeedback.
         * @memberof documentation
         * @interface IValidationFeedback
         * @property {string|null} [rubric_name] ValidationFeedback rubric_name
         * @property {number|null} [score] ValidationFeedback score
         * @property {string|null} [critique] ValidationFeedback critique
         * @property {boolean|null} [passed] ValidationFeedback passed
         */

        /**
         * Constructs a new ValidationFeedback.
         * @memberof documentation
         * @classdesc Represents a ValidationFeedback.
         * @implements IValidationFeedback
         * @constructor
         * @param {documentation.IValidationFeedback=} [properties] Properties to set
         */
        function ValidationFeedback(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ValidationFeedback rubric_name.
         * @member {string} rubric_name
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.rubric_name = "";

        /**
         * ValidationFeedback score.
         * @member {number} score
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.score = 0;

        /**
         * ValidationFeedback critique.
         * @member {string} critique
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.critique = "";

        /**
         * ValidationFeedback passed.
         * @member {boolean} passed
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.passed = false;

        /**
         * Creates a new ValidationFeedback instance using the specified properties.
         * @function create
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.IValidationFeedback=} [properties] Properties to set
         * @returns {documentation.ValidationFeedback} ValidationFeedback instance
         */
        ValidationFeedback.create = function create(properties) {
            return new ValidationFeedback(properties);
        };

        /**
         * Encodes the specified ValidationFeedback message. Does not implicitly {@link documentation.ValidationFeedback.verify|verify} messages.
         * @function encode
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.IValidationFeedback} message ValidationFeedback message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ValidationFeedback.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.rubric_name != null && Object.hasOwnProperty.call(message, "rubric_name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.rubric_name);
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                writer.uint32(/* id 2, wireType 5 =*/21).float(message.score);
            if (message.critique != null && Object.hasOwnProperty.call(message, "critique"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.critique);
            if (message.passed != null && Object.hasOwnProperty.call(message, "passed"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.passed);
            return writer;
        };

        /**
         * Encodes the specified ValidationFeedback message, length delimited. Does not implicitly {@link documentation.ValidationFeedback.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.IValidationFeedback} message ValidationFeedback message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ValidationFeedback.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ValidationFeedback message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ValidationFeedback} ValidationFeedback
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ValidationFeedback.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ValidationFeedback();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.rubric_name = reader.string();
                        break;
                    }
                case 2: {
                        message.score = reader.float();
                        break;
                    }
                case 3: {
                        message.critique = reader.string();
                        break;
                    }
                case 4: {
                        message.passed = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ValidationFeedback message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ValidationFeedback} ValidationFeedback
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ValidationFeedback.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ValidationFeedback message.
         * @function verify
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ValidationFeedback.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.rubric_name != null && message.hasOwnProperty("rubric_name"))
                if (!$util.isString(message.rubric_name))
                    return "rubric_name: string expected";
            if (message.score != null && message.hasOwnProperty("score"))
                if (typeof message.score !== "number")
                    return "score: number expected";
            if (message.critique != null && message.hasOwnProperty("critique"))
                if (!$util.isString(message.critique))
                    return "critique: string expected";
            if (message.passed != null && message.hasOwnProperty("passed"))
                if (typeof message.passed !== "boolean")
                    return "passed: boolean expected";
            return null;
        };

        /**
         * Creates a ValidationFeedback message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ValidationFeedback} ValidationFeedback
         */
        ValidationFeedback.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.ValidationFeedback)
                return object;
            var message = new $root.documentation.ValidationFeedback();
            if (object.rubric_name != null)
                message.rubric_name = String(object.rubric_name);
            if (object.score != null)
                message.score = Number(object.score);
            if (object.critique != null)
                message.critique = String(object.critique);
            if (object.passed != null)
                message.passed = Boolean(object.passed);
            return message;
        };

        /**
         * Creates a plain object from a ValidationFeedback message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.ValidationFeedback} message ValidationFeedback
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ValidationFeedback.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.rubric_name = "";
                object.score = 0;
                object.critique = "";
                object.passed = false;
            }
            if (message.rubric_name != null && message.hasOwnProperty("rubric_name"))
                object.rubric_name = message.rubric_name;
            if (message.score != null && message.hasOwnProperty("score"))
                object.score = options.json && !isFinite(message.score) ? String(message.score) : message.score;
            if (message.critique != null && message.hasOwnProperty("critique"))
                object.critique = message.critique;
            if (message.passed != null && message.hasOwnProperty("passed"))
                object.passed = message.passed;
            return object;
        };

        /**
         * Converts this ValidationFeedback to JSON.
         * @function toJSON
         * @memberof documentation.ValidationFeedback
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ValidationFeedback.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ValidationFeedback
         * @function getTypeUrl
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ValidationFeedback.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ValidationFeedback";
        };

        return ValidationFeedback;
    })();

    documentation.DocumentationFile = (function() {

        /**
         * Properties of a DocumentationFile.
         * @memberof documentation
         * @interface IDocumentationFile
         * @property {string|null} [path] DocumentationFile path
         * @property {string|null} [content] DocumentationFile content
         * @property {documentation.OutputFormat|null} [format] DocumentationFile format
         * @property {documentation.DocumentationType|null} [doc_type] DocumentationFile doc_type
         * @property {boolean|null} [is_main_readme] DocumentationFile is_main_readme
         * @property {Object.<string,string>|null} [metadata] DocumentationFile metadata
         * @property {Array.<documentation.IValidationFeedback>|null} [validation_results] DocumentationFile validation_results
         * @property {Array.<string>|null} [warnings] DocumentationFile warnings
         */

        /**
         * Constructs a new DocumentationFile.
         * @memberof documentation
         * @classdesc Represents a DocumentationFile.
         * @implements IDocumentationFile
         * @constructor
         * @param {documentation.IDocumentationFile=} [properties] Properties to set
         */
        function DocumentationFile(properties) {
            this.metadata = {};
            this.validation_results = [];
            this.warnings = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DocumentationFile path.
         * @member {string} path
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.path = "";

        /**
         * DocumentationFile content.
         * @member {string} content
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.content = "";

        /**
         * DocumentationFile format.
         * @member {documentation.OutputFormat} format
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.format = 0;

        /**
         * DocumentationFile doc_type.
         * @member {documentation.DocumentationType} doc_type
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.doc_type = 0;

        /**
         * DocumentationFile is_main_readme.
         * @member {boolean} is_main_readme
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.is_main_readme = false;

        /**
         * DocumentationFile metadata.
         * @member {Object.<string,string>} metadata
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.metadata = $util.emptyObject;

        /**
         * DocumentationFile validation_results.
         * @member {Array.<documentation.IValidationFeedback>} validation_results
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.validation_results = $util.emptyArray;

        /**
         * DocumentationFile warnings.
         * @member {Array.<string>} warnings
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.warnings = $util.emptyArray;

        /**
         * Creates a new DocumentationFile instance using the specified properties.
         * @function create
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.IDocumentationFile=} [properties] Properties to set
         * @returns {documentation.DocumentationFile} DocumentationFile instance
         */
        DocumentationFile.create = function create(properties) {
            return new DocumentationFile(properties);
        };

        /**
         * Encodes the specified DocumentationFile message. Does not implicitly {@link documentation.DocumentationFile.verify|verify} messages.
         * @function encode
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.IDocumentationFile} message DocumentationFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationFile.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.format != null && Object.hasOwnProperty.call(message, "format"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.format);
            if (message.doc_type != null && Object.hasOwnProperty.call(message, "doc_type"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.doc_type);
            if (message.is_main_readme != null && Object.hasOwnProperty.call(message, "is_main_readme"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.is_main_readme);
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                for (var keys = Object.keys(message.metadata), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.metadata[keys[i]]).ldelim();
            if (message.validation_results != null && message.validation_results.length)
                for (var i = 0; i < message.validation_results.length; ++i)
                    $root.documentation.ValidationFeedback.encode(message.validation_results[i], writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.warnings != null && message.warnings.length)
                for (var i = 0; i < message.warnings.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).string(message.warnings[i]);
            return writer;
        };

        /**
         * Encodes the specified DocumentationFile message, length delimited. Does not implicitly {@link documentation.DocumentationFile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.IDocumentationFile} message DocumentationFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationFile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DocumentationFile message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.DocumentationFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.DocumentationFile} DocumentationFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationFile.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.DocumentationFile(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.format = reader.int32();
                        break;
                    }
                case 4: {
                        message.doc_type = reader.int32();
                        break;
                    }
                case 5: {
                        message.is_main_readme = reader.bool();
                        break;
                    }
                case 6: {
                        if (message.metadata === $util.emptyObject)
                            message.metadata = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.metadata[key] = value;
                        break;
                    }
                case 7: {
                        if (!(message.validation_results && message.validation_results.length))
                            message.validation_results = [];
                        message.validation_results.push($root.documentation.ValidationFeedback.decode(reader, reader.uint32()));
                        break;
                    }
                case 8: {
                        if (!(message.warnings && message.warnings.length))
                            message.warnings = [];
                        message.warnings.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DocumentationFile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.DocumentationFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.DocumentationFile} DocumentationFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationFile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DocumentationFile message.
         * @function verify
         * @memberof documentation.DocumentationFile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DocumentationFile.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.format != null && message.hasOwnProperty("format"))
                switch (message.format) {
                default:
                    return "format: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                    break;
                }
            if (message.doc_type != null && message.hasOwnProperty("doc_type"))
                switch (message.doc_type) {
                default:
                    return "doc_type: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.is_main_readme != null && message.hasOwnProperty("is_main_readme"))
                if (typeof message.is_main_readme !== "boolean")
                    return "is_main_readme: boolean expected";
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                if (!$util.isObject(message.metadata))
                    return "metadata: object expected";
                var key = Object.keys(message.metadata);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.metadata[key[i]]))
                        return "metadata: string{k:string} expected";
            }
            if (message.validation_results != null && message.hasOwnProperty("validation_results")) {
                if (!Array.isArray(message.validation_results))
                    return "validation_results: array expected";
                for (var i = 0; i < message.validation_results.length; ++i) {
                    var error = $root.documentation.ValidationFeedback.verify(message.validation_results[i]);
                    if (error)
                        return "validation_results." + error;
                }
            }
            if (message.warnings != null && message.hasOwnProperty("warnings")) {
                if (!Array.isArray(message.warnings))
                    return "warnings: array expected";
                for (var i = 0; i < message.warnings.length; ++i)
                    if (!$util.isString(message.warnings[i]))
                        return "warnings: string[] expected";
            }
            return null;
        };

        /**
         * Creates a DocumentationFile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.DocumentationFile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.DocumentationFile} DocumentationFile
         */
        DocumentationFile.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.DocumentationFile)
                return object;
            var message = new $root.documentation.DocumentationFile();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            switch (object.format) {
            default:
                if (typeof object.format === "number") {
                    message.format = object.format;
                    break;
                }
                break;
            case "MARKDOWN":
            case 0:
                message.format = 0;
                break;
            case "ASCIIDOC":
            case 1:
                message.format = 1;
                break;
            case "RESTRUCTURED_TEXT":
            case 2:
                message.format = 2;
                break;
            case "HTML":
            case 3:
                message.format = 3;
                break;
            case "PDF":
            case 4:
                message.format = 4;
                break;
            case "MERMAID":
            case 5:
                message.format = 5;
                break;
            case "PLANTUML":
            case 6:
                message.format = 6;
                break;
            case "YAML":
            case 7:
                message.format = 7;
                break;
            case "CODE":
            case 8:
                message.format = 8;
                break;
            }
            switch (object.doc_type) {
            default:
                if (typeof object.doc_type === "number") {
                    message.doc_type = object.doc_type;
                    break;
                }
                break;
            case "README":
            case 0:
                message.doc_type = 0;
                break;
            case "API_REFERENCE":
            case 1:
                message.doc_type = 1;
                break;
            case "DIAGRAM":
            case 2:
                message.doc_type = 2;
                break;
            case "CHANGELOG":
            case 3:
                message.doc_type = 3;
                break;
            case "CODE_FILE":
            case 4:
                message.doc_type = 4;
                break;
            }
            if (object.is_main_readme != null)
                message.is_main_readme = Boolean(object.is_main_readme);
            if (object.metadata) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.DocumentationFile.metadata: object expected");
                message.metadata = {};
                for (var keys = Object.keys(object.metadata), i = 0; i < keys.length; ++i)
                    message.metadata[keys[i]] = String(object.metadata[keys[i]]);
            }
            if (object.validation_results) {
                if (!Array.isArray(object.validation_results))
                    throw TypeError(".documentation.DocumentationFile.validation_results: array expected");
                message.validation_results = [];
                for (var i = 0; i < object.validation_results.length; ++i) {
                    if (typeof object.validation_results[i] !== "object")
                        throw TypeError(".documentation.DocumentationFile.validation_results: object expected");
                    message.validation_results[i] = $root.documentation.ValidationFeedback.fromObject(object.validation_results[i]);
                }
            }
            if (object.warnings) {
                if (!Array.isArray(object.warnings))
                    throw TypeError(".documentation.DocumentationFile.warnings: array expected");
                message.warnings = [];
                for (var i = 0; i < object.warnings.length; ++i)
                    message.warnings[i] = String(object.warnings[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a DocumentationFile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.DocumentationFile} message DocumentationFile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DocumentationFile.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.validation_results = [];
                object.warnings = [];
            }
            if (options.objects || options.defaults)
                object.metadata = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.format = options.enums === String ? "MARKDOWN" : 0;
                object.doc_type = options.enums === String ? "README" : 0;
                object.is_main_readme = false;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.format != null && message.hasOwnProperty("format"))
                object.format = options.enums === String ? $root.documentation.OutputFormat[message.format] === undefined ? message.format : $root.documentation.OutputFormat[message.format] : message.format;
            if (message.doc_type != null && message.hasOwnProperty("doc_type"))
                object.doc_type = options.enums === String ? $root.documentation.DocumentationType[message.doc_type] === undefined ? message.doc_type : $root.documentation.DocumentationType[message.doc_type] : message.doc_type;
            if (message.is_main_readme != null && message.hasOwnProperty("is_main_readme"))
                object.is_main_readme = message.is_main_readme;
            var keys2;
            if (message.metadata && (keys2 = Object.keys(message.metadata)).length) {
                object.metadata = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.metadata[keys2[j]] = message.metadata[keys2[j]];
            }
            if (message.validation_results && message.validation_results.length) {
                object.validation_results = [];
                for (var j = 0; j < message.validation_results.length; ++j)
                    object.validation_results[j] = $root.documentation.ValidationFeedback.toObject(message.validation_results[j], options);
            }
            if (message.warnings && message.warnings.length) {
                object.warnings = [];
                for (var j = 0; j < message.warnings.length; ++j)
                    object.warnings[j] = message.warnings[j];
            }
            return object;
        };

        /**
         * Converts this DocumentationFile to JSON.
         * @function toJSON
         * @memberof documentation.DocumentationFile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DocumentationFile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for DocumentationFile
         * @function getTypeUrl
         * @memberof documentation.DocumentationFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DocumentationFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.DocumentationFile";
        };

        return DocumentationFile;
    })();

    documentation.GenerationStats = (function() {

        /**
         * Properties of a GenerationStats.
         * @memberof documentation
         * @interface IGenerationStats
         * @property {number|null} [total_files] GenerationStats total_files
         * @property {number|null} [total_tokens] GenerationStats total_tokens
         * @property {number|null} [api_calls] GenerationStats api_calls
         * @property {number|null} [processing_time_seconds] GenerationStats processing_time_seconds
         * @property {Array.<string>|null} [models_used] GenerationStats models_used
         * @property {Object.<string,number>|null} [token_usage] GenerationStats token_usage
         */

        /**
         * Constructs a new GenerationStats.
         * @memberof documentation
         * @classdesc Represents a GenerationStats.
         * @implements IGenerationStats
         * @constructor
         * @param {documentation.IGenerationStats=} [properties] Properties to set
         */
        function GenerationStats(properties) {
            this.models_used = [];
            this.token_usage = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GenerationStats total_files.
         * @member {number} total_files
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.total_files = 0;

        /**
         * GenerationStats total_tokens.
         * @member {number} total_tokens
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.total_tokens = 0;

        /**
         * GenerationStats api_calls.
         * @member {number} api_calls
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.api_calls = 0;

        /**
         * GenerationStats processing_time_seconds.
         * @member {number} processing_time_seconds
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.processing_time_seconds = 0;

        /**
         * GenerationStats models_used.
         * @member {Array.<string>} models_used
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.models_used = $util.emptyArray;

        /**
         * GenerationStats token_usage.
         * @member {Object.<string,number>} token_usage
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.token_usage = $util.emptyObject;

        /**
         * Creates a new GenerationStats instance using the specified properties.
         * @function create
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.IGenerationStats=} [properties] Properties to set
         * @returns {documentation.GenerationStats} GenerationStats instance
         */
        GenerationStats.create = function create(properties) {
            return new GenerationStats(properties);
        };

        /**
         * Encodes the specified GenerationStats message. Does not implicitly {@link documentation.GenerationStats.verify|verify} messages.
         * @function encode
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.IGenerationStats} message GenerationStats message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GenerationStats.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.total_files != null && Object.hasOwnProperty.call(message, "total_files"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.total_files);
            if (message.total_tokens != null && Object.hasOwnProperty.call(message, "total_tokens"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.total_tokens);
            if (message.api_calls != null && Object.hasOwnProperty.call(message, "api_calls"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.api_calls);
            if (message.processing_time_seconds != null && Object.hasOwnProperty.call(message, "processing_time_seconds"))
                writer.uint32(/* id 4, wireType 1 =*/33).double(message.processing_time_seconds);
            if (message.models_used != null && message.models_used.length)
                for (var i = 0; i < message.models_used.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.models_used[i]);
            if (message.token_usage != null && Object.hasOwnProperty.call(message, "token_usage"))
                for (var keys = Object.keys(message.token_usage), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 0 =*/16).int32(message.token_usage[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GenerationStats message, length delimited. Does not implicitly {@link documentation.GenerationStats.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.IGenerationStats} message GenerationStats message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GenerationStats.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GenerationStats message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.GenerationStats
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.GenerationStats} GenerationStats
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GenerationStats.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.GenerationStats(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.total_files = reader.int32();
                        break;
                    }
                case 2: {
                        message.total_tokens = reader.int32();
                        break;
                    }
                case 3: {
                        message.api_calls = reader.int32();
                        break;
                    }
                case 4: {
                        message.processing_time_seconds = reader.double();
                        break;
                    }
                case 5: {
                        if (!(message.models_used && message.models_used.length))
                            message.models_used = [];
                        message.models_used.push(reader.string());
                        break;
                    }
                case 6: {
                        if (message.token_usage === $util.emptyObject)
                            message.token_usage = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = 0;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.int32();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.token_usage[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GenerationStats message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.GenerationStats
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.GenerationStats} GenerationStats
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GenerationStats.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GenerationStats message.
         * @function verify
         * @memberof documentation.GenerationStats
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GenerationStats.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.total_files != null && message.hasOwnProperty("total_files"))
                if (!$util.isInteger(message.total_files))
                    return "total_files: integer expected";
            if (message.total_tokens != null && message.hasOwnProperty("total_tokens"))
                if (!$util.isInteger(message.total_tokens))
                    return "total_tokens: integer expected";
            if (message.api_calls != null && message.hasOwnProperty("api_calls"))
                if (!$util.isInteger(message.api_calls))
                    return "api_calls: integer expected";
            if (message.processing_time_seconds != null && message.hasOwnProperty("processing_time_seconds"))
                if (typeof message.processing_time_seconds !== "number")
                    return "processing_time_seconds: number expected";
            if (message.models_used != null && message.hasOwnProperty("models_used")) {
                if (!Array.isArray(message.models_used))
                    return "models_used: array expected";
                for (var i = 0; i < message.models_used.length; ++i)
                    if (!$util.isString(message.models_used[i]))
                        return "models_used: string[] expected";
            }
            if (message.token_usage != null && message.hasOwnProperty("token_usage")) {
                if (!$util.isObject(message.token_usage))
                    return "token_usage: object expected";
                var key = Object.keys(message.token_usage);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isInteger(message.token_usage[key[i]]))
                        return "token_usage: integer{k:string} expected";
            }
            return null;
        };

        /**
         * Creates a GenerationStats message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.GenerationStats
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.GenerationStats} GenerationStats
         */
        GenerationStats.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.GenerationStats)
                return object;
            var message = new $root.documentation.GenerationStats();
            if (object.total_files != null)
                message.total_files = object.total_files | 0;
            if (object.total_tokens != null)
                message.total_tokens = object.total_tokens | 0;
            if (object.api_calls != null)
                message.api_calls = object.api_calls | 0;
            if (object.processing_time_seconds != null)
                message.processing_time_seconds = Number(object.processing_time_seconds);
            if (object.models_used) {
                if (!Array.isArray(object.models_used))
                    throw TypeError(".documentation.GenerationStats.models_used: array expected");
                message.models_used = [];
                for (var i = 0; i < object.models_used.length; ++i)
                    message.models_used[i] = String(object.models_used[i]);
            }
            if (object.token_usage) {
                if (typeof object.token_usage !== "object")
                    throw TypeError(".documentation.GenerationStats.token_usage: object expected");
                message.token_usage = {};
                for (var keys = Object.keys(object.token_usage), i = 0; i < keys.length; ++i)
                    message.token_usage[keys[i]] = object.token_usage[keys[i]] | 0;
            }
            return message;
        };

        /**
         * Creates a plain object from a GenerationStats message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.GenerationStats} message GenerationStats
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GenerationStats.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.models_used = [];
            if (options.objects || options.defaults)
                object.token_usage = {};
            if (options.defaults) {
                object.total_files = 0;
                object.total_tokens = 0;
                object.api_calls = 0;
                object.processing_time_seconds = 0;
            }
            if (message.total_files != null && message.hasOwnProperty("total_files"))
                object.total_files = message.total_files;
            if (message.total_tokens != null && message.hasOwnProperty("total_tokens"))
                object.total_tokens = message.total_tokens;
            if (message.api_calls != null && message.hasOwnProperty("api_calls"))
                object.api_calls = message.api_calls;
            if (message.processing_time_seconds != null && message.hasOwnProperty("processing_time_seconds"))
                object.processing_time_seconds = options.json && !isFinite(message.processing_time_seconds) ? String(message.processing_time_seconds) : message.processing_time_seconds;
            if (message.models_used && message.models_used.length) {
                object.models_used = [];
                for (var j = 0; j < message.models_used.length; ++j)
                    object.models_used[j] = message.models_used[j];
            }
            var keys2;
            if (message.token_usage && (keys2 = Object.keys(message.token_usage)).length) {
                object.token_usage = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.token_usage[keys2[j]] = message.token_usage[keys2[j]];
            }
            return object;
        };

        /**
         * Converts this GenerationStats to JSON.
         * @function toJSON
         * @memberof documentation.GenerationStats
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GenerationStats.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GenerationStats
         * @function getTypeUrl
         * @memberof documentation.GenerationStats
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GenerationStats.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.GenerationStats";
        };

        return GenerationStats;
    })();

    documentation.ErrorDetail = (function() {

        /**
         * Properties of an ErrorDetail.
         * @memberof documentation
         * @interface IErrorDetail
         * @property {string|null} [code] ErrorDetail code
         * @property {string|null} [message] ErrorDetail message
         * @property {string|null} [stack_trace] ErrorDetail stack_trace
         * @property {Object.<string,string>|null} [context] ErrorDetail context
         * @property {google.protobuf.ITimestamp|null} [occurred_at] ErrorDetail occurred_at
         */

        /**
         * Constructs a new ErrorDetail.
         * @memberof documentation
         * @classdesc Represents an ErrorDetail.
         * @implements IErrorDetail
         * @constructor
         * @param {documentation.IErrorDetail=} [properties] Properties to set
         */
        function ErrorDetail(properties) {
            this.context = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ErrorDetail code.
         * @member {string} code
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.code = "";

        /**
         * ErrorDetail message.
         * @member {string} message
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.message = "";

        /**
         * ErrorDetail stack_trace.
         * @member {string|null|undefined} stack_trace
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.stack_trace = null;

        /**
         * ErrorDetail context.
         * @member {Object.<string,string>} context
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.context = $util.emptyObject;

        /**
         * ErrorDetail occurred_at.
         * @member {google.protobuf.ITimestamp|null|undefined} occurred_at
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.occurred_at = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(ErrorDetail.prototype, "_stack_trace", {
            get: $util.oneOfGetter($oneOfFields = ["stack_trace"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(ErrorDetail.prototype, "_occurred_at", {
            get: $util.oneOfGetter($oneOfFields = ["occurred_at"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ErrorDetail instance using the specified properties.
         * @function create
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.IErrorDetail=} [properties] Properties to set
         * @returns {documentation.ErrorDetail} ErrorDetail instance
         */
        ErrorDetail.create = function create(properties) {
            return new ErrorDetail(properties);
        };

        /**
         * Encodes the specified ErrorDetail message. Does not implicitly {@link documentation.ErrorDetail.verify|verify} messages.
         * @function encode
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.IErrorDetail} message ErrorDetail message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ErrorDetail.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.code);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.stack_trace != null && Object.hasOwnProperty.call(message, "stack_trace"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.stack_trace);
            if (message.context != null && Object.hasOwnProperty.call(message, "context"))
                for (var keys = Object.keys(message.context), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.context[keys[i]]).ldelim();
            if (message.occurred_at != null && Object.hasOwnProperty.call(message, "occurred_at"))
                $root.google.protobuf.Timestamp.encode(message.occurred_at, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ErrorDetail message, length delimited. Does not implicitly {@link documentation.ErrorDetail.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.IErrorDetail} message ErrorDetail message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ErrorDetail.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ErrorDetail message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ErrorDetail
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ErrorDetail} ErrorDetail
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ErrorDetail.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ErrorDetail(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.string();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                case 3: {
                        message.stack_trace = reader.string();
                        break;
                    }
                case 4: {
                        if (message.context === $util.emptyObject)
                            message.context = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.context[key] = value;
                        break;
                    }
                case 5: {
                        message.occurred_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an ErrorDetail message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ErrorDetail
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ErrorDetail} ErrorDetail
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ErrorDetail.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ErrorDetail message.
         * @function verify
         * @memberof documentation.ErrorDetail
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ErrorDetail.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.code != null && message.hasOwnProperty("code"))
                if (!$util.isString(message.code))
                    return "code: string expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.stack_trace != null && message.hasOwnProperty("stack_trace")) {
                properties._stack_trace = 1;
                if (!$util.isString(message.stack_trace))
                    return "stack_trace: string expected";
            }
            if (message.context != null && message.hasOwnProperty("context")) {
                if (!$util.isObject(message.context))
                    return "context: object expected";
                var key = Object.keys(message.context);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.context[key[i]]))
                        return "context: string{k:string} expected";
            }
            if (message.occurred_at != null && message.hasOwnProperty("occurred_at")) {
                properties._occurred_at = 1;
                {
                    var error = $root.google.protobuf.Timestamp.verify(message.occurred_at);
                    if (error)
                        return "occurred_at." + error;
                }
            }
            return null;
        };

        /**
         * Creates an ErrorDetail message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ErrorDetail
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ErrorDetail} ErrorDetail
         */
        ErrorDetail.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.ErrorDetail)
                return object;
            var message = new $root.documentation.ErrorDetail();
            if (object.code != null)
                message.code = String(object.code);
            if (object.message != null)
                message.message = String(object.message);
            if (object.stack_trace != null)
                message.stack_trace = String(object.stack_trace);
            if (object.context) {
                if (typeof object.context !== "object")
                    throw TypeError(".documentation.ErrorDetail.context: object expected");
                message.context = {};
                for (var keys = Object.keys(object.context), i = 0; i < keys.length; ++i)
                    message.context[keys[i]] = String(object.context[keys[i]]);
            }
            if (object.occurred_at != null) {
                if (typeof object.occurred_at !== "object")
                    throw TypeError(".documentation.ErrorDetail.occurred_at: object expected");
                message.occurred_at = $root.google.protobuf.Timestamp.fromObject(object.occurred_at);
            }
            return message;
        };

        /**
         * Creates a plain object from an ErrorDetail message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.ErrorDetail} message ErrorDetail
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ErrorDetail.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.objects || options.defaults)
                object.context = {};
            if (options.defaults) {
                object.code = "";
                object.message = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = message.code;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            if (message.stack_trace != null && message.hasOwnProperty("stack_trace")) {
                object.stack_trace = message.stack_trace;
                if (options.oneofs)
                    object._stack_trace = "stack_trace";
            }
            var keys2;
            if (message.context && (keys2 = Object.keys(message.context)).length) {
                object.context = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.context[keys2[j]] = message.context[keys2[j]];
            }
            if (message.occurred_at != null && message.hasOwnProperty("occurred_at")) {
                object.occurred_at = $root.google.protobuf.Timestamp.toObject(message.occurred_at, options);
                if (options.oneofs)
                    object._occurred_at = "occurred_at";
            }
            return object;
        };

        /**
         * Converts this ErrorDetail to JSON.
         * @function toJSON
         * @memberof documentation.ErrorDetail
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ErrorDetail.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ErrorDetail
         * @function getTypeUrl
         * @memberof documentation.ErrorDetail
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ErrorDetail.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ErrorDetail";
        };

        return ErrorDetail;
    })();

    /**
     * NodeKind enum.
     * @name documentation.NodeKind
     * @enum {number}
     * @property {number} REPOSITORY=0 REPOSITORY value
     * @property {number} FILE=1 FILE value
     * @property {number} MODULE=2 MODULE value
     * @property {number} CLASS=3 CLASS value
     * @property {number} INTERFACE=4 INTERFACE value
     * @property {number} FUNCTION=5 FUNCTION value
     * @property {number} ENDPOINT=6 ENDPOINT value
     * @property {number} CLUSTER=7 CLUSTER value
     */
    documentation.NodeKind = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "REPOSITORY"] = 0;
        values[valuesById[1] = "FILE"] = 1;
        values[valuesById[2] = "MODULE"] = 2;
        values[valuesById[3] = "CLASS"] = 3;
        values[valuesById[4] = "INTERFACE"] = 4;
        values[valuesById[5] = "FUNCTION"] = 5;
        values[valuesById[6] = "ENDPOINT"] = 6;
        values[valuesById[7] = "CLUSTER"] = 7;
        return values;
    })();

    documentation.SemanticSummary = (function() {

        /**
         * Properties of a SemanticSummary.
         * @memberof documentation
         * @interface ISemanticSummary
         * @property {string|null} [purpose] SemanticSummary purpose
         * @property {string|null} [feature_domain] SemanticSummary feature_domain
         * @property {number|null} [complexity_score] SemanticSummary complexity_score
         */

        /**
         * Constructs a new SemanticSummary.
         * @memberof documentation
         * @classdesc Represents a SemanticSummary.
         * @implements ISemanticSummary
         * @constructor
         * @param {documentation.ISemanticSummary=} [properties] Properties to set
         */
        function SemanticSummary(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SemanticSummary purpose.
         * @member {string|null|undefined} purpose
         * @memberof documentation.SemanticSummary
         * @instance
         */
        SemanticSummary.prototype.purpose = null;

        /**
         * SemanticSummary feature_domain.
         * @member {string|null|undefined} feature_domain
         * @memberof documentation.SemanticSummary
         * @instance
         */
        SemanticSummary.prototype.feature_domain = null;

        /**
         * SemanticSummary complexity_score.
         * @member {number|null|undefined} complexity_score
         * @memberof documentation.SemanticSummary
         * @instance
         */
        SemanticSummary.prototype.complexity_score = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(SemanticSummary.prototype, "_purpose", {
            get: $util.oneOfGetter($oneOfFields = ["purpose"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(SemanticSummary.prototype, "_feature_domain", {
            get: $util.oneOfGetter($oneOfFields = ["feature_domain"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(SemanticSummary.prototype, "_complexity_score", {
            get: $util.oneOfGetter($oneOfFields = ["complexity_score"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new SemanticSummary instance using the specified properties.
         * @function create
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.ISemanticSummary=} [properties] Properties to set
         * @returns {documentation.SemanticSummary} SemanticSummary instance
         */
        SemanticSummary.create = function create(properties) {
            return new SemanticSummary(properties);
        };

        /**
         * Encodes the specified SemanticSummary message. Does not implicitly {@link documentation.SemanticSummary.verify|verify} messages.
         * @function encode
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.ISemanticSummary} message SemanticSummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SemanticSummary.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.purpose != null && Object.hasOwnProperty.call(message, "purpose"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.purpose);
            if (message.feature_domain != null && Object.hasOwnProperty.call(message, "feature_domain"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.feature_domain);
            if (message.complexity_score != null && Object.hasOwnProperty.call(message, "complexity_score"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.complexity_score);
            return writer;
        };

        /**
         * Encodes the specified SemanticSummary message, length delimited. Does not implicitly {@link documentation.SemanticSummary.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.ISemanticSummary} message SemanticSummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SemanticSummary.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SemanticSummary message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.SemanticSummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.SemanticSummary} SemanticSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SemanticSummary.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.SemanticSummary();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.purpose = reader.string();
                        break;
                    }
                case 2: {
                        message.feature_domain = reader.string();
                        break;
                    }
                case 3: {
                        message.complexity_score = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SemanticSummary message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.SemanticSummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.SemanticSummary} SemanticSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SemanticSummary.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SemanticSummary message.
         * @function verify
         * @memberof documentation.SemanticSummary
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SemanticSummary.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.purpose != null && message.hasOwnProperty("purpose")) {
                properties._purpose = 1;
                if (!$util.isString(message.purpose))
                    return "purpose: string expected";
            }
            if (message.feature_domain != null && message.hasOwnProperty("feature_domain")) {
                properties._feature_domain = 1;
                if (!$util.isString(message.feature_domain))
                    return "feature_domain: string expected";
            }
            if (message.complexity_score != null && message.hasOwnProperty("complexity_score")) {
                properties._complexity_score = 1;
                if (!$util.isInteger(message.complexity_score))
                    return "complexity_score: integer expected";
            }
            return null;
        };

        /**
         * Creates a SemanticSummary message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.SemanticSummary
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.SemanticSummary} SemanticSummary
         */
        SemanticSummary.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.SemanticSummary)
                return object;
            var message = new $root.documentation.SemanticSummary();
            if (object.purpose != null)
                message.purpose = String(object.purpose);
            if (object.feature_domain != null)
                message.feature_domain = String(object.feature_domain);
            if (object.complexity_score != null)
                message.complexity_score = object.complexity_score | 0;
            return message;
        };

        /**
         * Creates a plain object from a SemanticSummary message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.SemanticSummary} message SemanticSummary
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SemanticSummary.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (message.purpose != null && message.hasOwnProperty("purpose")) {
                object.purpose = message.purpose;
                if (options.oneofs)
                    object._purpose = "purpose";
            }
            if (message.feature_domain != null && message.hasOwnProperty("feature_domain")) {
                object.feature_domain = message.feature_domain;
                if (options.oneofs)
                    object._feature_domain = "feature_domain";
            }
            if (message.complexity_score != null && message.hasOwnProperty("complexity_score")) {
                object.complexity_score = message.complexity_score;
                if (options.oneofs)
                    object._complexity_score = "complexity_score";
            }
            return object;
        };

        /**
         * Converts this SemanticSummary to JSON.
         * @function toJSON
         * @memberof documentation.SemanticSummary
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SemanticSummary.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SemanticSummary
         * @function getTypeUrl
         * @memberof documentation.SemanticSummary
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SemanticSummary.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.SemanticSummary";
        };

        return SemanticSummary;
    })();

    documentation.Node = (function() {

        /**
         * Properties of a Node.
         * @memberof documentation
         * @interface INode
         * @property {string|null} [uri] Node uri
         * @property {string|null} [project_id] Node project_id
         * @property {string|null} [repo_id] Node repo_id
         * @property {string|null} [name] Node name
         * @property {documentation.NodeKind|null} [kind] Node kind
         * @property {string|null} [file_path] Node file_path
         * @property {string|null} [language] Node language
         * @property {string|null} [code_snippet] Node code_snippet
         * @property {documentation.ISemanticSummary|null} [semantic_summary] Node semantic_summary
         * @property {string|null} [metadata] Node metadata
         */

        /**
         * Constructs a new Node.
         * @memberof documentation
         * @classdesc Represents a Node.
         * @implements INode
         * @constructor
         * @param {documentation.INode=} [properties] Properties to set
         */
        function Node(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Node uri.
         * @member {string} uri
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.uri = "";

        /**
         * Node project_id.
         * @member {string} project_id
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.project_id = "";

        /**
         * Node repo_id.
         * @member {string} repo_id
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.repo_id = "";

        /**
         * Node name.
         * @member {string} name
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.name = "";

        /**
         * Node kind.
         * @member {documentation.NodeKind} kind
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.kind = 0;

        /**
         * Node file_path.
         * @member {string} file_path
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.file_path = "";

        /**
         * Node language.
         * @member {string|null|undefined} language
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.language = null;

        /**
         * Node code_snippet.
         * @member {string|null|undefined} code_snippet
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.code_snippet = null;

        /**
         * Node semantic_summary.
         * @member {documentation.ISemanticSummary|null|undefined} semantic_summary
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.semantic_summary = null;

        /**
         * Node metadata.
         * @member {string|null|undefined} metadata
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.metadata = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_language", {
            get: $util.oneOfGetter($oneOfFields = ["language"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_code_snippet", {
            get: $util.oneOfGetter($oneOfFields = ["code_snippet"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_semantic_summary", {
            get: $util.oneOfGetter($oneOfFields = ["semantic_summary"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_metadata", {
            get: $util.oneOfGetter($oneOfFields = ["metadata"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new Node instance using the specified properties.
         * @function create
         * @memberof documentation.Node
         * @static
         * @param {documentation.INode=} [properties] Properties to set
         * @returns {documentation.Node} Node instance
         */
        Node.create = function create(properties) {
            return new Node(properties);
        };

        /**
         * Encodes the specified Node message. Does not implicitly {@link documentation.Node.verify|verify} messages.
         * @function encode
         * @memberof documentation.Node
         * @static
         * @param {documentation.INode} message Node message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Node.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.uri != null && Object.hasOwnProperty.call(message, "uri"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.uri);
            if (message.project_id != null && Object.hasOwnProperty.call(message, "project_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.project_id);
            if (message.repo_id != null && Object.hasOwnProperty.call(message, "repo_id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.repo_id);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.kind != null && Object.hasOwnProperty.call(message, "kind"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.kind);
            if (message.file_path != null && Object.hasOwnProperty.call(message, "file_path"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.file_path);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.language);
            if (message.code_snippet != null && Object.hasOwnProperty.call(message, "code_snippet"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.code_snippet);
            if (message.semantic_summary != null && Object.hasOwnProperty.call(message, "semantic_summary"))
                $root.documentation.SemanticSummary.encode(message.semantic_summary, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.metadata);
            return writer;
        };

        /**
         * Encodes the specified Node message, length delimited. Does not implicitly {@link documentation.Node.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Node
         * @static
         * @param {documentation.INode} message Node message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Node.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Node message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Node
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Node} Node
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Node.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Node();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.uri = reader.string();
                        break;
                    }
                case 2: {
                        message.project_id = reader.string();
                        break;
                    }
                case 3: {
                        message.repo_id = reader.string();
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        message.kind = reader.int32();
                        break;
                    }
                case 6: {
                        message.file_path = reader.string();
                        break;
                    }
                case 7: {
                        message.language = reader.string();
                        break;
                    }
                case 8: {
                        message.code_snippet = reader.string();
                        break;
                    }
                case 9: {
                        message.semantic_summary = $root.documentation.SemanticSummary.decode(reader, reader.uint32());
                        break;
                    }
                case 10: {
                        message.metadata = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Node message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Node
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Node} Node
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Node.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Node message.
         * @function verify
         * @memberof documentation.Node
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Node.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.uri != null && message.hasOwnProperty("uri"))
                if (!$util.isString(message.uri))
                    return "uri: string expected";
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                if (!$util.isString(message.project_id))
                    return "project_id: string expected";
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                if (!$util.isString(message.repo_id))
                    return "repo_id: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.kind != null && message.hasOwnProperty("kind"))
                switch (message.kind) {
                default:
                    return "kind: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                    break;
                }
            if (message.file_path != null && message.hasOwnProperty("file_path"))
                if (!$util.isString(message.file_path))
                    return "file_path: string expected";
            if (message.language != null && message.hasOwnProperty("language")) {
                properties._language = 1;
                if (!$util.isString(message.language))
                    return "language: string expected";
            }
            if (message.code_snippet != null && message.hasOwnProperty("code_snippet")) {
                properties._code_snippet = 1;
                if (!$util.isString(message.code_snippet))
                    return "code_snippet: string expected";
            }
            if (message.semantic_summary != null && message.hasOwnProperty("semantic_summary")) {
                properties._semantic_summary = 1;
                {
                    var error = $root.documentation.SemanticSummary.verify(message.semantic_summary);
                    if (error)
                        return "semantic_summary." + error;
                }
            }
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                properties._metadata = 1;
                if (!$util.isString(message.metadata))
                    return "metadata: string expected";
            }
            return null;
        };

        /**
         * Creates a Node message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Node
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Node} Node
         */
        Node.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.Node)
                return object;
            var message = new $root.documentation.Node();
            if (object.uri != null)
                message.uri = String(object.uri);
            if (object.project_id != null)
                message.project_id = String(object.project_id);
            if (object.repo_id != null)
                message.repo_id = String(object.repo_id);
            if (object.name != null)
                message.name = String(object.name);
            switch (object.kind) {
            default:
                if (typeof object.kind === "number") {
                    message.kind = object.kind;
                    break;
                }
                break;
            case "REPOSITORY":
            case 0:
                message.kind = 0;
                break;
            case "FILE":
            case 1:
                message.kind = 1;
                break;
            case "MODULE":
            case 2:
                message.kind = 2;
                break;
            case "CLASS":
            case 3:
                message.kind = 3;
                break;
            case "INTERFACE":
            case 4:
                message.kind = 4;
                break;
            case "FUNCTION":
            case 5:
                message.kind = 5;
                break;
            case "ENDPOINT":
            case 6:
                message.kind = 6;
                break;
            case "CLUSTER":
            case 7:
                message.kind = 7;
                break;
            }
            if (object.file_path != null)
                message.file_path = String(object.file_path);
            if (object.language != null)
                message.language = String(object.language);
            if (object.code_snippet != null)
                message.code_snippet = String(object.code_snippet);
            if (object.semantic_summary != null) {
                if (typeof object.semantic_summary !== "object")
                    throw TypeError(".documentation.Node.semantic_summary: object expected");
                message.semantic_summary = $root.documentation.SemanticSummary.fromObject(object.semantic_summary);
            }
            if (object.metadata != null)
                message.metadata = String(object.metadata);
            return message;
        };

        /**
         * Creates a plain object from a Node message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Node
         * @static
         * @param {documentation.Node} message Node
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Node.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.uri = "";
                object.project_id = "";
                object.repo_id = "";
                object.name = "";
                object.kind = options.enums === String ? "REPOSITORY" : 0;
                object.file_path = "";
            }
            if (message.uri != null && message.hasOwnProperty("uri"))
                object.uri = message.uri;
            if (message.project_id != null && message.hasOwnProperty("project_id"))
                object.project_id = message.project_id;
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                object.repo_id = message.repo_id;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.kind != null && message.hasOwnProperty("kind"))
                object.kind = options.enums === String ? $root.documentation.NodeKind[message.kind] === undefined ? message.kind : $root.documentation.NodeKind[message.kind] : message.kind;
            if (message.file_path != null && message.hasOwnProperty("file_path"))
                object.file_path = message.file_path;
            if (message.language != null && message.hasOwnProperty("language")) {
                object.language = message.language;
                if (options.oneofs)
                    object._language = "language";
            }
            if (message.code_snippet != null && message.hasOwnProperty("code_snippet")) {
                object.code_snippet = message.code_snippet;
                if (options.oneofs)
                    object._code_snippet = "code_snippet";
            }
            if (message.semantic_summary != null && message.hasOwnProperty("semantic_summary")) {
                object.semantic_summary = $root.documentation.SemanticSummary.toObject(message.semantic_summary, options);
                if (options.oneofs)
                    object._semantic_summary = "semantic_summary";
            }
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                object.metadata = message.metadata;
                if (options.oneofs)
                    object._metadata = "metadata";
            }
            return object;
        };

        /**
         * Converts this Node to JSON.
         * @function toJSON
         * @memberof documentation.Node
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Node.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Node
         * @function getTypeUrl
         * @memberof documentation.Node
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Node.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Node";
        };

        return Node;
    })();

    documentation.CodeFile = (function() {

        /**
         * Properties of a CodeFile.
         * @memberof documentation
         * @interface ICodeFile
         * @property {string|null} [path] CodeFile path
         * @property {string|null} [content] CodeFile content
         * @property {string|null} [language] CodeFile language
         * @property {documentation.ChangeStatus|null} [state] CodeFile state
         */

        /**
         * Constructs a new CodeFile.
         * @memberof documentation
         * @classdesc Represents a CodeFile.
         * @implements ICodeFile
         * @constructor
         * @param {documentation.ICodeFile=} [properties] Properties to set
         */
        function CodeFile(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CodeFile path.
         * @member {string} path
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.path = "";

        /**
         * CodeFile content.
         * @member {string} content
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.content = "";

        /**
         * CodeFile language.
         * @member {string} language
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.language = "";

        /**
         * CodeFile state.
         * @member {documentation.ChangeStatus} state
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.state = 0;

        /**
         * Creates a new CodeFile instance using the specified properties.
         * @function create
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.ICodeFile=} [properties] Properties to set
         * @returns {documentation.CodeFile} CodeFile instance
         */
        CodeFile.create = function create(properties) {
            return new CodeFile(properties);
        };

        /**
         * Encodes the specified CodeFile message. Does not implicitly {@link documentation.CodeFile.verify|verify} messages.
         * @function encode
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.ICodeFile} message CodeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeFile.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.language);
            if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.state);
            return writer;
        };

        /**
         * Encodes the specified CodeFile message, length delimited. Does not implicitly {@link documentation.CodeFile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.ICodeFile} message CodeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeFile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CodeFile message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CodeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CodeFile} CodeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeFile.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CodeFile();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.language = reader.string();
                        break;
                    }
                case 4: {
                        message.state = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CodeFile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CodeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CodeFile} CodeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeFile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CodeFile message.
         * @function verify
         * @memberof documentation.CodeFile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CodeFile.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.language != null && message.hasOwnProperty("language"))
                if (!$util.isString(message.language))
                    return "language: string expected";
            if (message.state != null && message.hasOwnProperty("state"))
                switch (message.state) {
                default:
                    return "state: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            return null;
        };

        /**
         * Creates a CodeFile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CodeFile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CodeFile} CodeFile
         */
        CodeFile.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.CodeFile)
                return object;
            var message = new $root.documentation.CodeFile();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            if (object.language != null)
                message.language = String(object.language);
            switch (object.state) {
            default:
                if (typeof object.state === "number") {
                    message.state = object.state;
                    break;
                }
                break;
            case "ADDED":
            case 0:
                message.state = 0;
                break;
            case "MODIFIED":
            case 1:
                message.state = 1;
                break;
            case "DELETED":
            case 2:
                message.state = 2;
                break;
            case "RENAMED":
            case 3:
                message.state = 3;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a CodeFile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.CodeFile} message CodeFile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CodeFile.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.language = "";
                object.state = options.enums === String ? "ADDED" : 0;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.language != null && message.hasOwnProperty("language"))
                object.language = message.language;
            if (message.state != null && message.hasOwnProperty("state"))
                object.state = options.enums === String ? $root.documentation.ChangeStatus[message.state] === undefined ? message.state : $root.documentation.ChangeStatus[message.state] : message.state;
            return object;
        };

        /**
         * Converts this CodeFile to JSON.
         * @function toJSON
         * @memberof documentation.CodeFile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CodeFile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CodeFile
         * @function getTypeUrl
         * @memberof documentation.CodeFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CodeFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CodeFile";
        };

        return CodeFile;
    })();

    documentation.MultiAgentTask = (function() {

        /**
         * Properties of a MultiAgentTask.
         * @memberof documentation
         * @interface IMultiAgentTask
         * @property {string|null} [task_id] MultiAgentTask task_id
         * @property {string|null} [repo_id] MultiAgentTask repo_id
         * @property {documentation.TaskType|null} [task_type] MultiAgentTask task_type
         * @property {Array.<string>|null} [added] MultiAgentTask added
         * @property {Array.<documentation.INode>|null} [modified] MultiAgentTask modified
         * @property {Array.<documentation.INode>|null} [deleted] MultiAgentTask deleted
         * @property {documentation.MultiAgentTask.TaskStatus|null} [status] MultiAgentTask status
         * @property {Array.<string>|null} [commit_message] MultiAgentTask commit_message
         * @property {Array.<string>|null} [commit_sha] MultiAgentTask commit_sha
         * @property {string|null} [pull_request_url] MultiAgentTask pull_request_url
         * @property {google.protobuf.ITimestamp|null} [started_at] MultiAgentTask started_at
         * @property {google.protobuf.ITimestamp|null} [completed_at] MultiAgentTask completed_at
         * @property {documentation.IRepository|null} [repository] MultiAgentTask repository
         * @property {Array.<documentation.IErrorDetail>|null} [errors] MultiAgentTask errors
         * @property {string|null} [installation_id] MultiAgentTask installation_id
         * @property {Array.<documentation.ICodeFile>|null} [files] MultiAgentTask files
         */

        /**
         * Constructs a new MultiAgentTask.
         * @memberof documentation
         * @classdesc Represents a MultiAgentTask.
         * @implements IMultiAgentTask
         * @constructor
         * @param {documentation.IMultiAgentTask=} [properties] Properties to set
         */
        function MultiAgentTask(properties) {
            this.added = [];
            this.modified = [];
            this.deleted = [];
            this.commit_message = [];
            this.commit_sha = [];
            this.errors = [];
            this.files = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MultiAgentTask task_id.
         * @member {string} task_id
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.task_id = "";

        /**
         * MultiAgentTask repo_id.
         * @member {string} repo_id
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.repo_id = "";

        /**
         * MultiAgentTask task_type.
         * @member {documentation.TaskType} task_type
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.task_type = 0;

        /**
         * MultiAgentTask added.
         * @member {Array.<string>} added
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.added = $util.emptyArray;

        /**
         * MultiAgentTask modified.
         * @member {Array.<documentation.INode>} modified
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.modified = $util.emptyArray;

        /**
         * MultiAgentTask deleted.
         * @member {Array.<documentation.INode>} deleted
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.deleted = $util.emptyArray;

        /**
         * MultiAgentTask status.
         * @member {documentation.MultiAgentTask.TaskStatus} status
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.status = 0;

        /**
         * MultiAgentTask commit_message.
         * @member {Array.<string>} commit_message
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.commit_message = $util.emptyArray;

        /**
         * MultiAgentTask commit_sha.
         * @member {Array.<string>} commit_sha
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.commit_sha = $util.emptyArray;

        /**
         * MultiAgentTask pull_request_url.
         * @member {string|null|undefined} pull_request_url
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.pull_request_url = null;

        /**
         * MultiAgentTask started_at.
         * @member {google.protobuf.ITimestamp|null|undefined} started_at
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.started_at = null;

        /**
         * MultiAgentTask completed_at.
         * @member {google.protobuf.ITimestamp|null|undefined} completed_at
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.completed_at = null;

        /**
         * MultiAgentTask repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.repository = null;

        /**
         * MultiAgentTask errors.
         * @member {Array.<documentation.IErrorDetail>} errors
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.errors = $util.emptyArray;

        /**
         * MultiAgentTask installation_id.
         * @member {string} installation_id
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.installation_id = "";

        /**
         * MultiAgentTask files.
         * @member {Array.<documentation.ICodeFile>} files
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.files = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(MultiAgentTask.prototype, "_pull_request_url", {
            get: $util.oneOfGetter($oneOfFields = ["pull_request_url"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new MultiAgentTask instance using the specified properties.
         * @function create
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.IMultiAgentTask=} [properties] Properties to set
         * @returns {documentation.MultiAgentTask} MultiAgentTask instance
         */
        MultiAgentTask.create = function create(properties) {
            return new MultiAgentTask(properties);
        };

        /**
         * Encodes the specified MultiAgentTask message. Does not implicitly {@link documentation.MultiAgentTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.IMultiAgentTask} message MultiAgentTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiAgentTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.repo_id != null && Object.hasOwnProperty.call(message, "repo_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.repo_id);
            if (message.task_type != null && Object.hasOwnProperty.call(message, "task_type"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.task_type);
            if (message.added != null && message.added.length)
                for (var i = 0; i < message.added.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.added[i]);
            if (message.modified != null && message.modified.length)
                for (var i = 0; i < message.modified.length; ++i)
                    $root.documentation.Node.encode(message.modified[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.deleted != null && message.deleted.length)
                for (var i = 0; i < message.deleted.length; ++i)
                    $root.documentation.Node.encode(message.deleted[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.status);
            if (message.commit_message != null && message.commit_message.length)
                for (var i = 0; i < message.commit_message.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).string(message.commit_message[i]);
            if (message.commit_sha != null && message.commit_sha.length)
                for (var i = 0; i < message.commit_sha.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).string(message.commit_sha[i]);
            if (message.pull_request_url != null && Object.hasOwnProperty.call(message, "pull_request_url"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.pull_request_url);
            if (message.started_at != null && Object.hasOwnProperty.call(message, "started_at"))
                $root.google.protobuf.Timestamp.encode(message.started_at, writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.completed_at != null && Object.hasOwnProperty.call(message, "completed_at"))
                $root.google.protobuf.Timestamp.encode(message.completed_at, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
            if (message.errors != null && message.errors.length)
                for (var i = 0; i < message.errors.length; ++i)
                    $root.documentation.ErrorDetail.encode(message.errors[i], writer.uint32(/* id 14, wireType 2 =*/114).fork()).ldelim();
            if (message.installation_id != null && Object.hasOwnProperty.call(message, "installation_id"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.installation_id);
            if (message.files != null && message.files.length)
                for (var i = 0; i < message.files.length; ++i)
                    $root.documentation.CodeFile.encode(message.files[i], writer.uint32(/* id 16, wireType 2 =*/130).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MultiAgentTask message, length delimited. Does not implicitly {@link documentation.MultiAgentTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.IMultiAgentTask} message MultiAgentTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiAgentTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MultiAgentTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.MultiAgentTask} MultiAgentTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiAgentTask.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.MultiAgentTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.repo_id = reader.string();
                        break;
                    }
                case 3: {
                        message.task_type = reader.int32();
                        break;
                    }
                case 4: {
                        if (!(message.added && message.added.length))
                            message.added = [];
                        message.added.push(reader.string());
                        break;
                    }
                case 5: {
                        if (!(message.modified && message.modified.length))
                            message.modified = [];
                        message.modified.push($root.documentation.Node.decode(reader, reader.uint32()));
                        break;
                    }
                case 6: {
                        if (!(message.deleted && message.deleted.length))
                            message.deleted = [];
                        message.deleted.push($root.documentation.Node.decode(reader, reader.uint32()));
                        break;
                    }
                case 7: {
                        message.status = reader.int32();
                        break;
                    }
                case 8: {
                        if (!(message.commit_message && message.commit_message.length))
                            message.commit_message = [];
                        message.commit_message.push(reader.string());
                        break;
                    }
                case 9: {
                        if (!(message.commit_sha && message.commit_sha.length))
                            message.commit_sha = [];
                        message.commit_sha.push(reader.string());
                        break;
                    }
                case 10: {
                        message.pull_request_url = reader.string();
                        break;
                    }
                case 11: {
                        message.started_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 12: {
                        message.completed_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 13: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 14: {
                        if (!(message.errors && message.errors.length))
                            message.errors = [];
                        message.errors.push($root.documentation.ErrorDetail.decode(reader, reader.uint32()));
                        break;
                    }
                case 15: {
                        message.installation_id = reader.string();
                        break;
                    }
                case 16: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.documentation.CodeFile.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MultiAgentTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.MultiAgentTask} MultiAgentTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiAgentTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MultiAgentTask message.
         * @function verify
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MultiAgentTask.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                if (!$util.isString(message.repo_id))
                    return "repo_id: string expected";
            if (message.task_type != null && message.hasOwnProperty("task_type"))
                switch (message.task_type) {
                default:
                    return "task_type: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                    break;
                }
            if (message.added != null && message.hasOwnProperty("added")) {
                if (!Array.isArray(message.added))
                    return "added: array expected";
                for (var i = 0; i < message.added.length; ++i)
                    if (!$util.isString(message.added[i]))
                        return "added: string[] expected";
            }
            if (message.modified != null && message.hasOwnProperty("modified")) {
                if (!Array.isArray(message.modified))
                    return "modified: array expected";
                for (var i = 0; i < message.modified.length; ++i) {
                    var error = $root.documentation.Node.verify(message.modified[i]);
                    if (error)
                        return "modified." + error;
                }
            }
            if (message.deleted != null && message.hasOwnProperty("deleted")) {
                if (!Array.isArray(message.deleted))
                    return "deleted: array expected";
                for (var i = 0; i < message.deleted.length; ++i) {
                    var error = $root.documentation.Node.verify(message.deleted[i]);
                    if (error)
                        return "deleted." + error;
                }
            }
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.commit_message != null && message.hasOwnProperty("commit_message")) {
                if (!Array.isArray(message.commit_message))
                    return "commit_message: array expected";
                for (var i = 0; i < message.commit_message.length; ++i)
                    if (!$util.isString(message.commit_message[i]))
                        return "commit_message: string[] expected";
            }
            if (message.commit_sha != null && message.hasOwnProperty("commit_sha")) {
                if (!Array.isArray(message.commit_sha))
                    return "commit_sha: array expected";
                for (var i = 0; i < message.commit_sha.length; ++i)
                    if (!$util.isString(message.commit_sha[i]))
                        return "commit_sha: string[] expected";
            }
            if (message.pull_request_url != null && message.hasOwnProperty("pull_request_url")) {
                properties._pull_request_url = 1;
                if (!$util.isString(message.pull_request_url))
                    return "pull_request_url: string expected";
            }
            if (message.started_at != null && message.hasOwnProperty("started_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.started_at);
                if (error)
                    return "started_at." + error;
            }
            if (message.completed_at != null && message.hasOwnProperty("completed_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.completed_at);
                if (error)
                    return "completed_at." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.errors != null && message.hasOwnProperty("errors")) {
                if (!Array.isArray(message.errors))
                    return "errors: array expected";
                for (var i = 0; i < message.errors.length; ++i) {
                    var error = $root.documentation.ErrorDetail.verify(message.errors[i]);
                    if (error)
                        return "errors." + error;
                }
            }
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                if (!$util.isString(message.installation_id))
                    return "installation_id: string expected";
            if (message.files != null && message.hasOwnProperty("files")) {
                if (!Array.isArray(message.files))
                    return "files: array expected";
                for (var i = 0; i < message.files.length; ++i) {
                    var error = $root.documentation.CodeFile.verify(message.files[i]);
                    if (error)
                        return "files." + error;
                }
            }
            return null;
        };

        /**
         * Creates a MultiAgentTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.MultiAgentTask} MultiAgentTask
         */
        MultiAgentTask.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.MultiAgentTask)
                return object;
            var message = new $root.documentation.MultiAgentTask();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.repo_id != null)
                message.repo_id = String(object.repo_id);
            switch (object.task_type) {
            default:
                if (typeof object.task_type === "number") {
                    message.task_type = object.task_type;
                    break;
                }
                break;
            case "UNKNOWN_TASK":
            case 0:
                message.task_type = 0;
                break;
            case "INITIALIZE":
            case 1:
                message.task_type = 1;
                break;
            case "UPDATE":
            case 2:
                message.task_type = 2;
                break;
            case "REGENERATE":
            case 3:
                message.task_type = 3;
                break;
            case "VALIDATE":
            case 4:
                message.task_type = 4;
                break;
            case "REPARSE":
            case 5:
                message.task_type = 5;
                break;
            case "DELETE":
            case 6:
                message.task_type = 6;
                break;
            }
            if (object.added) {
                if (!Array.isArray(object.added))
                    throw TypeError(".documentation.MultiAgentTask.added: array expected");
                message.added = [];
                for (var i = 0; i < object.added.length; ++i)
                    message.added[i] = String(object.added[i]);
            }
            if (object.modified) {
                if (!Array.isArray(object.modified))
                    throw TypeError(".documentation.MultiAgentTask.modified: array expected");
                message.modified = [];
                for (var i = 0; i < object.modified.length; ++i) {
                    if (typeof object.modified[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.modified: object expected");
                    message.modified[i] = $root.documentation.Node.fromObject(object.modified[i]);
                }
            }
            if (object.deleted) {
                if (!Array.isArray(object.deleted))
                    throw TypeError(".documentation.MultiAgentTask.deleted: array expected");
                message.deleted = [];
                for (var i = 0; i < object.deleted.length; ++i) {
                    if (typeof object.deleted[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.deleted: object expected");
                    message.deleted[i] = $root.documentation.Node.fromObject(object.deleted[i]);
                }
            }
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "SUCCESS":
            case 0:
                message.status = 0;
                break;
            case "PARTIAL_SUCCESS":
            case 1:
                message.status = 1;
                break;
            case "FAILED":
            case 2:
                message.status = 2;
                break;
            case "CANCELLED":
            case 3:
                message.status = 3;
                break;
            case "TIMEOUT":
            case 4:
                message.status = 4;
                break;
            }
            if (object.commit_message) {
                if (!Array.isArray(object.commit_message))
                    throw TypeError(".documentation.MultiAgentTask.commit_message: array expected");
                message.commit_message = [];
                for (var i = 0; i < object.commit_message.length; ++i)
                    message.commit_message[i] = String(object.commit_message[i]);
            }
            if (object.commit_sha) {
                if (!Array.isArray(object.commit_sha))
                    throw TypeError(".documentation.MultiAgentTask.commit_sha: array expected");
                message.commit_sha = [];
                for (var i = 0; i < object.commit_sha.length; ++i)
                    message.commit_sha[i] = String(object.commit_sha[i]);
            }
            if (object.pull_request_url != null)
                message.pull_request_url = String(object.pull_request_url);
            if (object.started_at != null) {
                if (typeof object.started_at !== "object")
                    throw TypeError(".documentation.MultiAgentTask.started_at: object expected");
                message.started_at = $root.google.protobuf.Timestamp.fromObject(object.started_at);
            }
            if (object.completed_at != null) {
                if (typeof object.completed_at !== "object")
                    throw TypeError(".documentation.MultiAgentTask.completed_at: object expected");
                message.completed_at = $root.google.protobuf.Timestamp.fromObject(object.completed_at);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.MultiAgentTask.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.errors) {
                if (!Array.isArray(object.errors))
                    throw TypeError(".documentation.MultiAgentTask.errors: array expected");
                message.errors = [];
                for (var i = 0; i < object.errors.length; ++i) {
                    if (typeof object.errors[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.errors: object expected");
                    message.errors[i] = $root.documentation.ErrorDetail.fromObject(object.errors[i]);
                }
            }
            if (object.installation_id != null)
                message.installation_id = String(object.installation_id);
            if (object.files) {
                if (!Array.isArray(object.files))
                    throw TypeError(".documentation.MultiAgentTask.files: array expected");
                message.files = [];
                for (var i = 0; i < object.files.length; ++i) {
                    if (typeof object.files[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.files: object expected");
                    message.files[i] = $root.documentation.CodeFile.fromObject(object.files[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a MultiAgentTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.MultiAgentTask} message MultiAgentTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MultiAgentTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.added = [];
                object.modified = [];
                object.deleted = [];
                object.commit_message = [];
                object.commit_sha = [];
                object.errors = [];
                object.files = [];
            }
            if (options.defaults) {
                object.task_id = "";
                object.repo_id = "";
                object.task_type = options.enums === String ? "UNKNOWN_TASK" : 0;
                object.status = options.enums === String ? "SUCCESS" : 0;
                object.started_at = null;
                object.completed_at = null;
                object.repository = null;
                object.installation_id = "";
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                object.repo_id = message.repo_id;
            if (message.task_type != null && message.hasOwnProperty("task_type"))
                object.task_type = options.enums === String ? $root.documentation.TaskType[message.task_type] === undefined ? message.task_type : $root.documentation.TaskType[message.task_type] : message.task_type;
            if (message.added && message.added.length) {
                object.added = [];
                for (var j = 0; j < message.added.length; ++j)
                    object.added[j] = message.added[j];
            }
            if (message.modified && message.modified.length) {
                object.modified = [];
                for (var j = 0; j < message.modified.length; ++j)
                    object.modified[j] = $root.documentation.Node.toObject(message.modified[j], options);
            }
            if (message.deleted && message.deleted.length) {
                object.deleted = [];
                for (var j = 0; j < message.deleted.length; ++j)
                    object.deleted[j] = $root.documentation.Node.toObject(message.deleted[j], options);
            }
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.MultiAgentTask.TaskStatus[message.status] === undefined ? message.status : $root.documentation.MultiAgentTask.TaskStatus[message.status] : message.status;
            if (message.commit_message && message.commit_message.length) {
                object.commit_message = [];
                for (var j = 0; j < message.commit_message.length; ++j)
                    object.commit_message[j] = message.commit_message[j];
            }
            if (message.commit_sha && message.commit_sha.length) {
                object.commit_sha = [];
                for (var j = 0; j < message.commit_sha.length; ++j)
                    object.commit_sha[j] = message.commit_sha[j];
            }
            if (message.pull_request_url != null && message.hasOwnProperty("pull_request_url")) {
                object.pull_request_url = message.pull_request_url;
                if (options.oneofs)
                    object._pull_request_url = "pull_request_url";
            }
            if (message.started_at != null && message.hasOwnProperty("started_at"))
                object.started_at = $root.google.protobuf.Timestamp.toObject(message.started_at, options);
            if (message.completed_at != null && message.hasOwnProperty("completed_at"))
                object.completed_at = $root.google.protobuf.Timestamp.toObject(message.completed_at, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.errors && message.errors.length) {
                object.errors = [];
                for (var j = 0; j < message.errors.length; ++j)
                    object.errors[j] = $root.documentation.ErrorDetail.toObject(message.errors[j], options);
            }
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                object.installation_id = message.installation_id;
            if (message.files && message.files.length) {
                object.files = [];
                for (var j = 0; j < message.files.length; ++j)
                    object.files[j] = $root.documentation.CodeFile.toObject(message.files[j], options);
            }
            return object;
        };

        /**
         * Converts this MultiAgentTask to JSON.
         * @function toJSON
         * @memberof documentation.MultiAgentTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MultiAgentTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for MultiAgentTask
         * @function getTypeUrl
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MultiAgentTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.MultiAgentTask";
        };

        /**
         * TaskStatus enum.
         * @name documentation.MultiAgentTask.TaskStatus
         * @enum {number}
         * @property {number} SUCCESS=0 SUCCESS value
         * @property {number} PARTIAL_SUCCESS=1 PARTIAL_SUCCESS value
         * @property {number} FAILED=2 FAILED value
         * @property {number} CANCELLED=3 CANCELLED value
         * @property {number} TIMEOUT=4 TIMEOUT value
         */
        MultiAgentTask.TaskStatus = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "SUCCESS"] = 0;
            values[valuesById[1] = "PARTIAL_SUCCESS"] = 1;
            values[valuesById[2] = "FAILED"] = 2;
            values[valuesById[3] = "CANCELLED"] = 3;
            values[valuesById[4] = "TIMEOUT"] = 4;
            return values;
        })();

        return MultiAgentTask;
    })();

    documentation.RepositoryStateUpdate = (function() {

        /**
         * Properties of a RepositoryStateUpdate.
         * @memberof documentation
         * @interface IRepositoryStateUpdate
         * @property {string|null} [repo_id] RepositoryStateUpdate repo_id
         * @property {documentation.RepositoryStateUpdate.State|null} [state] RepositoryStateUpdate state
         */

        /**
         * Constructs a new RepositoryStateUpdate.
         * @memberof documentation
         * @classdesc Represents a RepositoryStateUpdate.
         * @implements IRepositoryStateUpdate
         * @constructor
         * @param {documentation.IRepositoryStateUpdate=} [properties] Properties to set
         */
        function RepositoryStateUpdate(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepositoryStateUpdate repo_id.
         * @member {string} repo_id
         * @memberof documentation.RepositoryStateUpdate
         * @instance
         */
        RepositoryStateUpdate.prototype.repo_id = "";

        /**
         * RepositoryStateUpdate state.
         * @member {documentation.RepositoryStateUpdate.State} state
         * @memberof documentation.RepositoryStateUpdate
         * @instance
         */
        RepositoryStateUpdate.prototype.state = 0;

        /**
         * Creates a new RepositoryStateUpdate instance using the specified properties.
         * @function create
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.IRepositoryStateUpdate=} [properties] Properties to set
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate instance
         */
        RepositoryStateUpdate.create = function create(properties) {
            return new RepositoryStateUpdate(properties);
        };

        /**
         * Encodes the specified RepositoryStateUpdate message. Does not implicitly {@link documentation.RepositoryStateUpdate.verify|verify} messages.
         * @function encode
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.IRepositoryStateUpdate} message RepositoryStateUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepositoryStateUpdate.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repo_id != null && Object.hasOwnProperty.call(message, "repo_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.repo_id);
            if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.state);
            return writer;
        };

        /**
         * Encodes the specified RepositoryStateUpdate message, length delimited. Does not implicitly {@link documentation.RepositoryStateUpdate.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.IRepositoryStateUpdate} message RepositoryStateUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepositoryStateUpdate.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepositoryStateUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepositoryStateUpdate.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.RepositoryStateUpdate();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repo_id = reader.string();
                        break;
                    }
                case 2: {
                        message.state = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepositoryStateUpdate message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepositoryStateUpdate.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepositoryStateUpdate message.
         * @function verify
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepositoryStateUpdate.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                if (!$util.isString(message.repo_id))
                    return "repo_id: string expected";
            if (message.state != null && message.hasOwnProperty("state"))
                switch (message.state) {
                default:
                    return "state: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            return null;
        };

        /**
         * Creates a RepositoryStateUpdate message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate
         */
        RepositoryStateUpdate.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.RepositoryStateUpdate)
                return object;
            var message = new $root.documentation.RepositoryStateUpdate();
            if (object.repo_id != null)
                message.repo_id = String(object.repo_id);
            switch (object.state) {
            default:
                if (typeof object.state === "number") {
                    message.state = object.state;
                    break;
                }
                break;
            case "PENDING":
            case 0:
                message.state = 0;
                break;
            case "INDEXING":
            case 1:
                message.state = 1;
                break;
            case "GENERATING":
            case 2:
                message.state = 2;
                break;
            case "INDEXED":
            case 3:
                message.state = 3;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a RepositoryStateUpdate message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.RepositoryStateUpdate} message RepositoryStateUpdate
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepositoryStateUpdate.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.repo_id = "";
                object.state = options.enums === String ? "PENDING" : 0;
            }
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                object.repo_id = message.repo_id;
            if (message.state != null && message.hasOwnProperty("state"))
                object.state = options.enums === String ? $root.documentation.RepositoryStateUpdate.State[message.state] === undefined ? message.state : $root.documentation.RepositoryStateUpdate.State[message.state] : message.state;
            return object;
        };

        /**
         * Converts this RepositoryStateUpdate to JSON.
         * @function toJSON
         * @memberof documentation.RepositoryStateUpdate
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepositoryStateUpdate.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepositoryStateUpdate
         * @function getTypeUrl
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepositoryStateUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.RepositoryStateUpdate";
        };

        /**
         * State enum.
         * @name documentation.RepositoryStateUpdate.State
         * @enum {number}
         * @property {number} PENDING=0 PENDING value
         * @property {number} INDEXING=1 INDEXING value
         * @property {number} GENERATING=2 GENERATING value
         * @property {number} INDEXED=3 INDEXED value
         */
        RepositoryStateUpdate.State = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "PENDING"] = 0;
            values[valuesById[1] = "INDEXING"] = 1;
            values[valuesById[2] = "GENERATING"] = 2;
            values[valuesById[3] = "INDEXED"] = 3;
            return values;
        })();

        return RepositoryStateUpdate;
    })();

    documentation.TaskResult = (function() {

        /**
         * Properties of a TaskResult.
         * @memberof documentation
         * @interface ITaskResult
         * @property {string|null} [task_id] TaskResult task_id
         * @property {string|null} [correlation_id] TaskResult correlation_id
         * @property {documentation.TaskResult.TaskStatus|null} [status] TaskResult status
         * @property {Array.<documentation.IDocumentationFile>|null} [generated_files] TaskResult generated_files
         * @property {documentation.IGenerationStats|null} [stats] TaskResult stats
         * @property {string|null} [commit_message] TaskResult commit_message
         * @property {string|null} [commit_sha] TaskResult commit_sha
         * @property {string|null} [pull_request_url] TaskResult pull_request_url
         * @property {Array.<documentation.IErrorDetail>|null} [errors] TaskResult errors
         * @property {Array.<string>|null} [warnings] TaskResult warnings
         * @property {google.protobuf.ITimestamp|null} [started_at] TaskResult started_at
         * @property {google.protobuf.ITimestamp|null} [completed_at] TaskResult completed_at
         * @property {documentation.IRepository|null} [repository] TaskResult repository
         * @property {string|null} [installation_id] TaskResult installation_id
         * @property {documentation.ITaskWrapper|null} [original_task] TaskResult original_task
         * @property {string|null} [project_id] TaskResult project_id
         * @property {string|null} [repo_id] TaskResult repo_id
         */

        /**
         * Constructs a new TaskResult.
         * @memberof documentation
         * @classdesc Represents a TaskResult.
         * @implements ITaskResult
         * @constructor
         * @param {documentation.ITaskResult=} [properties] Properties to set
         */
        function TaskResult(properties) {
            this.generated_files = [];
            this.errors = [];
            this.warnings = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskResult task_id.
         * @member {string} task_id
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.task_id = "";

        /**
         * TaskResult correlation_id.
         * @member {string} correlation_id
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.correlation_id = "";

        /**
         * TaskResult status.
         * @member {documentation.TaskResult.TaskStatus} status
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.status = 0;

        /**
         * TaskResult generated_files.
         * @member {Array.<documentation.IDocumentationFile>} generated_files
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.generated_files = $util.emptyArray;

        /**
         * TaskResult stats.
         * @member {documentation.IGenerationStats|null|undefined} stats
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.stats = null;

        /**
         * TaskResult commit_message.
         * @member {string} commit_message
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.commit_message = "";

        /**
         * TaskResult commit_sha.
         * @member {string} commit_sha
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.commit_sha = "";

        /**
         * TaskResult pull_request_url.
         * @member {string} pull_request_url
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.pull_request_url = "";

        /**
         * TaskResult errors.
         * @member {Array.<documentation.IErrorDetail>} errors
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.errors = $util.emptyArray;

        /**
         * TaskResult warnings.
         * @member {Array.<string>} warnings
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.warnings = $util.emptyArray;

        /**
         * TaskResult started_at.
         * @member {google.protobuf.ITimestamp|null|undefined} started_at
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.started_at = null;

        /**
         * TaskResult completed_at.
         * @member {google.protobuf.ITimestamp|null|undefined} completed_at
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.completed_at = null;

        /**
         * TaskResult repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.repository = null;

        /**
         * TaskResult installation_id.
         * @member {string} installation_id
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.installation_id = "";

        /**
         * TaskResult original_task.
         * @member {documentation.ITaskWrapper|null|undefined} original_task
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.original_task = null;

        /**
         * TaskResult project_id.
         * @member {string|null|undefined} project_id
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.project_id = null;

        /**
         * TaskResult repo_id.
         * @member {string} repo_id
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.repo_id = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(TaskResult.prototype, "_original_task", {
            get: $util.oneOfGetter($oneOfFields = ["original_task"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(TaskResult.prototype, "_project_id", {
            get: $util.oneOfGetter($oneOfFields = ["project_id"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new TaskResult instance using the specified properties.
         * @function create
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.ITaskResult=} [properties] Properties to set
         * @returns {documentation.TaskResult} TaskResult instance
         */
        TaskResult.create = function create(properties) {
            return new TaskResult(properties);
        };

        /**
         * Encodes the specified TaskResult message. Does not implicitly {@link documentation.TaskResult.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.ITaskResult} message TaskResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.correlation_id != null && Object.hasOwnProperty.call(message, "correlation_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlation_id);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.status);
            if (message.generated_files != null && message.generated_files.length)
                for (var i = 0; i < message.generated_files.length; ++i)
                    $root.documentation.DocumentationFile.encode(message.generated_files[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.stats != null && Object.hasOwnProperty.call(message, "stats"))
                $root.documentation.GenerationStats.encode(message.stats, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.commit_message != null && Object.hasOwnProperty.call(message, "commit_message"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.commit_message);
            if (message.commit_sha != null && Object.hasOwnProperty.call(message, "commit_sha"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.commit_sha);
            if (message.pull_request_url != null && Object.hasOwnProperty.call(message, "pull_request_url"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.pull_request_url);
            if (message.errors != null && message.errors.length)
                for (var i = 0; i < message.errors.length; ++i)
                    $root.documentation.ErrorDetail.encode(message.errors[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            if (message.warnings != null && message.warnings.length)
                for (var i = 0; i < message.warnings.length; ++i)
                    writer.uint32(/* id 10, wireType 2 =*/82).string(message.warnings[i]);
            if (message.started_at != null && Object.hasOwnProperty.call(message, "started_at"))
                $root.google.protobuf.Timestamp.encode(message.started_at, writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.completed_at != null && Object.hasOwnProperty.call(message, "completed_at"))
                $root.google.protobuf.Timestamp.encode(message.completed_at, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
            if (message.installation_id != null && Object.hasOwnProperty.call(message, "installation_id"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.installation_id);
            if (message.original_task != null && Object.hasOwnProperty.call(message, "original_task"))
                $root.documentation.TaskWrapper.encode(message.original_task, writer.uint32(/* id 15, wireType 2 =*/122).fork()).ldelim();
            if (message.project_id != null && Object.hasOwnProperty.call(message, "project_id"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.project_id);
            if (message.repo_id != null && Object.hasOwnProperty.call(message, "repo_id"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.repo_id);
            return writer;
        };

        /**
         * Encodes the specified TaskResult message, length delimited. Does not implicitly {@link documentation.TaskResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.ITaskResult} message TaskResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskResult message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskResult} TaskResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskResult.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.correlation_id = reader.string();
                        break;
                    }
                case 3: {
                        message.status = reader.int32();
                        break;
                    }
                case 4: {
                        if (!(message.generated_files && message.generated_files.length))
                            message.generated_files = [];
                        message.generated_files.push($root.documentation.DocumentationFile.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        message.stats = $root.documentation.GenerationStats.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.commit_message = reader.string();
                        break;
                    }
                case 7: {
                        message.commit_sha = reader.string();
                        break;
                    }
                case 8: {
                        message.pull_request_url = reader.string();
                        break;
                    }
                case 9: {
                        if (!(message.errors && message.errors.length))
                            message.errors = [];
                        message.errors.push($root.documentation.ErrorDetail.decode(reader, reader.uint32()));
                        break;
                    }
                case 10: {
                        if (!(message.warnings && message.warnings.length))
                            message.warnings = [];
                        message.warnings.push(reader.string());
                        break;
                    }
                case 11: {
                        message.started_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 12: {
                        message.completed_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 13: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 14: {
                        message.installation_id = reader.string();
                        break;
                    }
                case 15: {
                        message.original_task = $root.documentation.TaskWrapper.decode(reader, reader.uint32());
                        break;
                    }
                case 16: {
                        message.project_id = reader.string();
                        break;
                    }
                case 17: {
                        message.repo_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskResult} TaskResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskResult message.
         * @function verify
         * @memberof documentation.TaskResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                if (!$util.isString(message.correlation_id))
                    return "correlation_id: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.generated_files != null && message.hasOwnProperty("generated_files")) {
                if (!Array.isArray(message.generated_files))
                    return "generated_files: array expected";
                for (var i = 0; i < message.generated_files.length; ++i) {
                    var error = $root.documentation.DocumentationFile.verify(message.generated_files[i]);
                    if (error)
                        return "generated_files." + error;
                }
            }
            if (message.stats != null && message.hasOwnProperty("stats")) {
                var error = $root.documentation.GenerationStats.verify(message.stats);
                if (error)
                    return "stats." + error;
            }
            if (message.commit_message != null && message.hasOwnProperty("commit_message"))
                if (!$util.isString(message.commit_message))
                    return "commit_message: string expected";
            if (message.commit_sha != null && message.hasOwnProperty("commit_sha"))
                if (!$util.isString(message.commit_sha))
                    return "commit_sha: string expected";
            if (message.pull_request_url != null && message.hasOwnProperty("pull_request_url"))
                if (!$util.isString(message.pull_request_url))
                    return "pull_request_url: string expected";
            if (message.errors != null && message.hasOwnProperty("errors")) {
                if (!Array.isArray(message.errors))
                    return "errors: array expected";
                for (var i = 0; i < message.errors.length; ++i) {
                    var error = $root.documentation.ErrorDetail.verify(message.errors[i]);
                    if (error)
                        return "errors." + error;
                }
            }
            if (message.warnings != null && message.hasOwnProperty("warnings")) {
                if (!Array.isArray(message.warnings))
                    return "warnings: array expected";
                for (var i = 0; i < message.warnings.length; ++i)
                    if (!$util.isString(message.warnings[i]))
                        return "warnings: string[] expected";
            }
            if (message.started_at != null && message.hasOwnProperty("started_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.started_at);
                if (error)
                    return "started_at." + error;
            }
            if (message.completed_at != null && message.hasOwnProperty("completed_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.completed_at);
                if (error)
                    return "completed_at." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                if (!$util.isString(message.installation_id))
                    return "installation_id: string expected";
            if (message.original_task != null && message.hasOwnProperty("original_task")) {
                properties._original_task = 1;
                {
                    var error = $root.documentation.TaskWrapper.verify(message.original_task);
                    if (error)
                        return "original_task." + error;
                }
            }
            if (message.project_id != null && message.hasOwnProperty("project_id")) {
                properties._project_id = 1;
                if (!$util.isString(message.project_id))
                    return "project_id: string expected";
            }
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                if (!$util.isString(message.repo_id))
                    return "repo_id: string expected";
            return null;
        };

        /**
         * Creates a TaskResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskResult} TaskResult
         */
        TaskResult.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.TaskResult)
                return object;
            var message = new $root.documentation.TaskResult();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.correlation_id != null)
                message.correlation_id = String(object.correlation_id);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "SUCCESS":
            case 0:
                message.status = 0;
                break;
            case "PARTIAL_SUCCESS":
            case 1:
                message.status = 1;
                break;
            case "FAILED":
            case 2:
                message.status = 2;
                break;
            case "CANCELLED":
            case 3:
                message.status = 3;
                break;
            case "TIMEOUT":
            case 4:
                message.status = 4;
                break;
            }
            if (object.generated_files) {
                if (!Array.isArray(object.generated_files))
                    throw TypeError(".documentation.TaskResult.generated_files: array expected");
                message.generated_files = [];
                for (var i = 0; i < object.generated_files.length; ++i) {
                    if (typeof object.generated_files[i] !== "object")
                        throw TypeError(".documentation.TaskResult.generated_files: object expected");
                    message.generated_files[i] = $root.documentation.DocumentationFile.fromObject(object.generated_files[i]);
                }
            }
            if (object.stats != null) {
                if (typeof object.stats !== "object")
                    throw TypeError(".documentation.TaskResult.stats: object expected");
                message.stats = $root.documentation.GenerationStats.fromObject(object.stats);
            }
            if (object.commit_message != null)
                message.commit_message = String(object.commit_message);
            if (object.commit_sha != null)
                message.commit_sha = String(object.commit_sha);
            if (object.pull_request_url != null)
                message.pull_request_url = String(object.pull_request_url);
            if (object.errors) {
                if (!Array.isArray(object.errors))
                    throw TypeError(".documentation.TaskResult.errors: array expected");
                message.errors = [];
                for (var i = 0; i < object.errors.length; ++i) {
                    if (typeof object.errors[i] !== "object")
                        throw TypeError(".documentation.TaskResult.errors: object expected");
                    message.errors[i] = $root.documentation.ErrorDetail.fromObject(object.errors[i]);
                }
            }
            if (object.warnings) {
                if (!Array.isArray(object.warnings))
                    throw TypeError(".documentation.TaskResult.warnings: array expected");
                message.warnings = [];
                for (var i = 0; i < object.warnings.length; ++i)
                    message.warnings[i] = String(object.warnings[i]);
            }
            if (object.started_at != null) {
                if (typeof object.started_at !== "object")
                    throw TypeError(".documentation.TaskResult.started_at: object expected");
                message.started_at = $root.google.protobuf.Timestamp.fromObject(object.started_at);
            }
            if (object.completed_at != null) {
                if (typeof object.completed_at !== "object")
                    throw TypeError(".documentation.TaskResult.completed_at: object expected");
                message.completed_at = $root.google.protobuf.Timestamp.fromObject(object.completed_at);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.TaskResult.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.installation_id != null)
                message.installation_id = String(object.installation_id);
            if (object.original_task != null) {
                if (typeof object.original_task !== "object")
                    throw TypeError(".documentation.TaskResult.original_task: object expected");
                message.original_task = $root.documentation.TaskWrapper.fromObject(object.original_task);
            }
            if (object.project_id != null)
                message.project_id = String(object.project_id);
            if (object.repo_id != null)
                message.repo_id = String(object.repo_id);
            return message;
        };

        /**
         * Creates a plain object from a TaskResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.TaskResult} message TaskResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.generated_files = [];
                object.errors = [];
                object.warnings = [];
            }
            if (options.defaults) {
                object.task_id = "";
                object.correlation_id = "";
                object.status = options.enums === String ? "SUCCESS" : 0;
                object.stats = null;
                object.commit_message = "";
                object.commit_sha = "";
                object.pull_request_url = "";
                object.started_at = null;
                object.completed_at = null;
                object.repository = null;
                object.installation_id = "";
                object.repo_id = "";
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                object.correlation_id = message.correlation_id;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.TaskResult.TaskStatus[message.status] === undefined ? message.status : $root.documentation.TaskResult.TaskStatus[message.status] : message.status;
            if (message.generated_files && message.generated_files.length) {
                object.generated_files = [];
                for (var j = 0; j < message.generated_files.length; ++j)
                    object.generated_files[j] = $root.documentation.DocumentationFile.toObject(message.generated_files[j], options);
            }
            if (message.stats != null && message.hasOwnProperty("stats"))
                object.stats = $root.documentation.GenerationStats.toObject(message.stats, options);
            if (message.commit_message != null && message.hasOwnProperty("commit_message"))
                object.commit_message = message.commit_message;
            if (message.commit_sha != null && message.hasOwnProperty("commit_sha"))
                object.commit_sha = message.commit_sha;
            if (message.pull_request_url != null && message.hasOwnProperty("pull_request_url"))
                object.pull_request_url = message.pull_request_url;
            if (message.errors && message.errors.length) {
                object.errors = [];
                for (var j = 0; j < message.errors.length; ++j)
                    object.errors[j] = $root.documentation.ErrorDetail.toObject(message.errors[j], options);
            }
            if (message.warnings && message.warnings.length) {
                object.warnings = [];
                for (var j = 0; j < message.warnings.length; ++j)
                    object.warnings[j] = message.warnings[j];
            }
            if (message.started_at != null && message.hasOwnProperty("started_at"))
                object.started_at = $root.google.protobuf.Timestamp.toObject(message.started_at, options);
            if (message.completed_at != null && message.hasOwnProperty("completed_at"))
                object.completed_at = $root.google.protobuf.Timestamp.toObject(message.completed_at, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                object.installation_id = message.installation_id;
            if (message.original_task != null && message.hasOwnProperty("original_task")) {
                object.original_task = $root.documentation.TaskWrapper.toObject(message.original_task, options);
                if (options.oneofs)
                    object._original_task = "original_task";
            }
            if (message.project_id != null && message.hasOwnProperty("project_id")) {
                object.project_id = message.project_id;
                if (options.oneofs)
                    object._project_id = "project_id";
            }
            if (message.repo_id != null && message.hasOwnProperty("repo_id"))
                object.repo_id = message.repo_id;
            return object;
        };

        /**
         * Converts this TaskResult to JSON.
         * @function toJSON
         * @memberof documentation.TaskResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskResult
         * @function getTypeUrl
         * @memberof documentation.TaskResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskResult";
        };

        /**
         * TaskStatus enum.
         * @name documentation.TaskResult.TaskStatus
         * @enum {number}
         * @property {number} SUCCESS=0 SUCCESS value
         * @property {number} PARTIAL_SUCCESS=1 PARTIAL_SUCCESS value
         * @property {number} FAILED=2 FAILED value
         * @property {number} CANCELLED=3 CANCELLED value
         * @property {number} TIMEOUT=4 TIMEOUT value
         */
        TaskResult.TaskStatus = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "SUCCESS"] = 0;
            values[valuesById[1] = "PARTIAL_SUCCESS"] = 1;
            values[valuesById[2] = "FAILED"] = 2;
            values[valuesById[3] = "CANCELLED"] = 3;
            values[valuesById[4] = "TIMEOUT"] = 4;
            return values;
        })();

        return TaskResult;
    })();

    documentation.PlatformSyncRequest = (function() {

        /**
         * Properties of a PlatformSyncRequest.
         * @memberof documentation
         * @interface IPlatformSyncRequest
         * @property {string|null} [installation_id] PlatformSyncRequest installation_id
         * @property {string|null} [delivery_id] PlatformSyncRequest delivery_id
         * @property {string|null} [user_id] PlatformSyncRequest user_id
         * @property {Array.<documentation.IInitRepository>|null} [repositories] PlatformSyncRequest repositories
         * @property {Array.<string>|null} [removed_repository_ids] PlatformSyncRequest removed_repository_ids
         * @property {boolean|null} [installation_deleted] PlatformSyncRequest installation_deleted
         */

        /**
         * Constructs a new PlatformSyncRequest.
         * @memberof documentation
         * @classdesc Represents a PlatformSyncRequest.
         * @implements IPlatformSyncRequest
         * @constructor
         * @param {documentation.IPlatformSyncRequest=} [properties] Properties to set
         */
        function PlatformSyncRequest(properties) {
            this.repositories = [];
            this.removed_repository_ids = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlatformSyncRequest installation_id.
         * @member {string} installation_id
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.installation_id = "";

        /**
         * PlatformSyncRequest delivery_id.
         * @member {string} delivery_id
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.delivery_id = "";

        /**
         * PlatformSyncRequest user_id.
         * @member {string} user_id
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.user_id = "";

        /**
         * PlatformSyncRequest repositories.
         * @member {Array.<documentation.IInitRepository>} repositories
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.repositories = $util.emptyArray;

        /**
         * PlatformSyncRequest removed_repository_ids.
         * @member {Array.<string>} removed_repository_ids
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.removed_repository_ids = $util.emptyArray;

        /**
         * PlatformSyncRequest installation_deleted.
         * @member {boolean} installation_deleted
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.installation_deleted = false;

        /**
         * Creates a new PlatformSyncRequest instance using the specified properties.
         * @function create
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.IPlatformSyncRequest=} [properties] Properties to set
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest instance
         */
        PlatformSyncRequest.create = function create(properties) {
            return new PlatformSyncRequest(properties);
        };

        /**
         * Encodes the specified PlatformSyncRequest message. Does not implicitly {@link documentation.PlatformSyncRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.IPlatformSyncRequest} message PlatformSyncRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlatformSyncRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.installation_id != null && Object.hasOwnProperty.call(message, "installation_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.installation_id);
            if (message.delivery_id != null && Object.hasOwnProperty.call(message, "delivery_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.delivery_id);
            if (message.user_id != null && Object.hasOwnProperty.call(message, "user_id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.user_id);
            if (message.repositories != null && message.repositories.length)
                for (var i = 0; i < message.repositories.length; ++i)
                    $root.documentation.InitRepository.encode(message.repositories[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.removed_repository_ids != null && message.removed_repository_ids.length)
                for (var i = 0; i < message.removed_repository_ids.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.removed_repository_ids[i]);
            if (message.installation_deleted != null && Object.hasOwnProperty.call(message, "installation_deleted"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.installation_deleted);
            return writer;
        };

        /**
         * Encodes the specified PlatformSyncRequest message, length delimited. Does not implicitly {@link documentation.PlatformSyncRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.IPlatformSyncRequest} message PlatformSyncRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlatformSyncRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlatformSyncRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlatformSyncRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.PlatformSyncRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.installation_id = reader.string();
                        break;
                    }
                case 2: {
                        message.delivery_id = reader.string();
                        break;
                    }
                case 3: {
                        message.user_id = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.repositories && message.repositories.length))
                            message.repositories = [];
                        message.repositories.push($root.documentation.InitRepository.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        if (!(message.removed_repository_ids && message.removed_repository_ids.length))
                            message.removed_repository_ids = [];
                        message.removed_repository_ids.push(reader.string());
                        break;
                    }
                case 6: {
                        message.installation_deleted = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlatformSyncRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlatformSyncRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlatformSyncRequest message.
         * @function verify
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlatformSyncRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                if (!$util.isString(message.installation_id))
                    return "installation_id: string expected";
            if (message.delivery_id != null && message.hasOwnProperty("delivery_id"))
                if (!$util.isString(message.delivery_id))
                    return "delivery_id: string expected";
            if (message.user_id != null && message.hasOwnProperty("user_id"))
                if (!$util.isString(message.user_id))
                    return "user_id: string expected";
            if (message.repositories != null && message.hasOwnProperty("repositories")) {
                if (!Array.isArray(message.repositories))
                    return "repositories: array expected";
                for (var i = 0; i < message.repositories.length; ++i) {
                    var error = $root.documentation.InitRepository.verify(message.repositories[i]);
                    if (error)
                        return "repositories." + error;
                }
            }
            if (message.removed_repository_ids != null && message.hasOwnProperty("removed_repository_ids")) {
                if (!Array.isArray(message.removed_repository_ids))
                    return "removed_repository_ids: array expected";
                for (var i = 0; i < message.removed_repository_ids.length; ++i)
                    if (!$util.isString(message.removed_repository_ids[i]))
                        return "removed_repository_ids: string[] expected";
            }
            if (message.installation_deleted != null && message.hasOwnProperty("installation_deleted"))
                if (typeof message.installation_deleted !== "boolean")
                    return "installation_deleted: boolean expected";
            return null;
        };

        /**
         * Creates a PlatformSyncRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest
         */
        PlatformSyncRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.PlatformSyncRequest)
                return object;
            var message = new $root.documentation.PlatformSyncRequest();
            if (object.installation_id != null)
                message.installation_id = String(object.installation_id);
            if (object.delivery_id != null)
                message.delivery_id = String(object.delivery_id);
            if (object.user_id != null)
                message.user_id = String(object.user_id);
            if (object.repositories) {
                if (!Array.isArray(object.repositories))
                    throw TypeError(".documentation.PlatformSyncRequest.repositories: array expected");
                message.repositories = [];
                for (var i = 0; i < object.repositories.length; ++i) {
                    if (typeof object.repositories[i] !== "object")
                        throw TypeError(".documentation.PlatformSyncRequest.repositories: object expected");
                    message.repositories[i] = $root.documentation.InitRepository.fromObject(object.repositories[i]);
                }
            }
            if (object.removed_repository_ids) {
                if (!Array.isArray(object.removed_repository_ids))
                    throw TypeError(".documentation.PlatformSyncRequest.removed_repository_ids: array expected");
                message.removed_repository_ids = [];
                for (var i = 0; i < object.removed_repository_ids.length; ++i)
                    message.removed_repository_ids[i] = String(object.removed_repository_ids[i]);
            }
            if (object.installation_deleted != null)
                message.installation_deleted = Boolean(object.installation_deleted);
            return message;
        };

        /**
         * Creates a plain object from a PlatformSyncRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.PlatformSyncRequest} message PlatformSyncRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlatformSyncRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.repositories = [];
                object.removed_repository_ids = [];
            }
            if (options.defaults) {
                object.installation_id = "";
                object.delivery_id = "";
                object.user_id = "";
                object.installation_deleted = false;
            }
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                object.installation_id = message.installation_id;
            if (message.delivery_id != null && message.hasOwnProperty("delivery_id"))
                object.delivery_id = message.delivery_id;
            if (message.user_id != null && message.hasOwnProperty("user_id"))
                object.user_id = message.user_id;
            if (message.repositories && message.repositories.length) {
                object.repositories = [];
                for (var j = 0; j < message.repositories.length; ++j)
                    object.repositories[j] = $root.documentation.InitRepository.toObject(message.repositories[j], options);
            }
            if (message.removed_repository_ids && message.removed_repository_ids.length) {
                object.removed_repository_ids = [];
                for (var j = 0; j < message.removed_repository_ids.length; ++j)
                    object.removed_repository_ids[j] = message.removed_repository_ids[j];
            }
            if (message.installation_deleted != null && message.hasOwnProperty("installation_deleted"))
                object.installation_deleted = message.installation_deleted;
            return object;
        };

        /**
         * Converts this PlatformSyncRequest to JSON.
         * @function toJSON
         * @memberof documentation.PlatformSyncRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlatformSyncRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlatformSyncRequest
         * @function getTypeUrl
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlatformSyncRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.PlatformSyncRequest";
        };

        return PlatformSyncRequest;
    })();

    documentation.InitializeRequest = (function() {

        /**
         * Properties of an InitializeRequest.
         * @memberof documentation
         * @interface IInitializeRequest
         * @property {string|null} [installation_id] InitializeRequest installation_id
         * @property {string|null} [repository_full_name] InitializeRequest repository_full_name
         * @property {string|null} [config_id] InitializeRequest config_id
         */

        /**
         * Constructs a new InitializeRequest.
         * @memberof documentation
         * @classdesc Represents an InitializeRequest.
         * @implements IInitializeRequest
         * @constructor
         * @param {documentation.IInitializeRequest=} [properties] Properties to set
         */
        function InitializeRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitializeRequest installation_id.
         * @member {string} installation_id
         * @memberof documentation.InitializeRequest
         * @instance
         */
        InitializeRequest.prototype.installation_id = "";

        /**
         * InitializeRequest repository_full_name.
         * @member {string} repository_full_name
         * @memberof documentation.InitializeRequest
         * @instance
         */
        InitializeRequest.prototype.repository_full_name = "";

        /**
         * InitializeRequest config_id.
         * @member {string|null|undefined} config_id
         * @memberof documentation.InitializeRequest
         * @instance
         */
        InitializeRequest.prototype.config_id = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(InitializeRequest.prototype, "_config_id", {
            get: $util.oneOfGetter($oneOfFields = ["config_id"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new InitializeRequest instance using the specified properties.
         * @function create
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.IInitializeRequest=} [properties] Properties to set
         * @returns {documentation.InitializeRequest} InitializeRequest instance
         */
        InitializeRequest.create = function create(properties) {
            return new InitializeRequest(properties);
        };

        /**
         * Encodes the specified InitializeRequest message. Does not implicitly {@link documentation.InitializeRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.IInitializeRequest} message InitializeRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.installation_id != null && Object.hasOwnProperty.call(message, "installation_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.installation_id);
            if (message.repository_full_name != null && Object.hasOwnProperty.call(message, "repository_full_name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.repository_full_name);
            if (message.config_id != null && Object.hasOwnProperty.call(message, "config_id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.config_id);
            return writer;
        };

        /**
         * Encodes the specified InitializeRequest message, length delimited. Does not implicitly {@link documentation.InitializeRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.IInitializeRequest} message InitializeRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitializeRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitializeRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitializeRequest} InitializeRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitializeRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.installation_id = reader.string();
                        break;
                    }
                case 2: {
                        message.repository_full_name = reader.string();
                        break;
                    }
                case 3: {
                        message.config_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitializeRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitializeRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitializeRequest} InitializeRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitializeRequest message.
         * @function verify
         * @memberof documentation.InitializeRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitializeRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                if (!$util.isString(message.installation_id))
                    return "installation_id: string expected";
            if (message.repository_full_name != null && message.hasOwnProperty("repository_full_name"))
                if (!$util.isString(message.repository_full_name))
                    return "repository_full_name: string expected";
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                properties._config_id = 1;
                if (!$util.isString(message.config_id))
                    return "config_id: string expected";
            }
            return null;
        };

        /**
         * Creates an InitializeRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitializeRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitializeRequest} InitializeRequest
         */
        InitializeRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.InitializeRequest)
                return object;
            var message = new $root.documentation.InitializeRequest();
            if (object.installation_id != null)
                message.installation_id = String(object.installation_id);
            if (object.repository_full_name != null)
                message.repository_full_name = String(object.repository_full_name);
            if (object.config_id != null)
                message.config_id = String(object.config_id);
            return message;
        };

        /**
         * Creates a plain object from an InitializeRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.InitializeRequest} message InitializeRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitializeRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.installation_id = "";
                object.repository_full_name = "";
            }
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                object.installation_id = message.installation_id;
            if (message.repository_full_name != null && message.hasOwnProperty("repository_full_name"))
                object.repository_full_name = message.repository_full_name;
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                object.config_id = message.config_id;
                if (options.oneofs)
                    object._config_id = "config_id";
            }
            return object;
        };

        /**
         * Converts this InitializeRequest to JSON.
         * @function toJSON
         * @memberof documentation.InitializeRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitializeRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitializeRequest
         * @function getTypeUrl
         * @memberof documentation.InitializeRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitializeRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitializeRequest";
        };

        return InitializeRequest;
    })();

    documentation.InitializeResponse = (function() {

        /**
         * Properties of an InitializeResponse.
         * @memberof documentation
         * @interface IInitializeResponse
         * @property {string|null} [task_id] InitializeResponse task_id
         * @property {string|null} [queue_position] InitializeResponse queue_position
         * @property {google.protobuf.ITimestamp|null} [estimated_completion] InitializeResponse estimated_completion
         */

        /**
         * Constructs a new InitializeResponse.
         * @memberof documentation
         * @classdesc Represents an InitializeResponse.
         * @implements IInitializeResponse
         * @constructor
         * @param {documentation.IInitializeResponse=} [properties] Properties to set
         */
        function InitializeResponse(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitializeResponse task_id.
         * @member {string} task_id
         * @memberof documentation.InitializeResponse
         * @instance
         */
        InitializeResponse.prototype.task_id = "";

        /**
         * InitializeResponse queue_position.
         * @member {string} queue_position
         * @memberof documentation.InitializeResponse
         * @instance
         */
        InitializeResponse.prototype.queue_position = "";

        /**
         * InitializeResponse estimated_completion.
         * @member {google.protobuf.ITimestamp|null|undefined} estimated_completion
         * @memberof documentation.InitializeResponse
         * @instance
         */
        InitializeResponse.prototype.estimated_completion = null;

        /**
         * Creates a new InitializeResponse instance using the specified properties.
         * @function create
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.IInitializeResponse=} [properties] Properties to set
         * @returns {documentation.InitializeResponse} InitializeResponse instance
         */
        InitializeResponse.create = function create(properties) {
            return new InitializeResponse(properties);
        };

        /**
         * Encodes the specified InitializeResponse message. Does not implicitly {@link documentation.InitializeResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.IInitializeResponse} message InitializeResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.queue_position != null && Object.hasOwnProperty.call(message, "queue_position"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.queue_position);
            if (message.estimated_completion != null && Object.hasOwnProperty.call(message, "estimated_completion"))
                $root.google.protobuf.Timestamp.encode(message.estimated_completion, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified InitializeResponse message, length delimited. Does not implicitly {@link documentation.InitializeResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.IInitializeResponse} message InitializeResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitializeResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitializeResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitializeResponse} InitializeResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitializeResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.queue_position = reader.string();
                        break;
                    }
                case 3: {
                        message.estimated_completion = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitializeResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitializeResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitializeResponse} InitializeResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitializeResponse message.
         * @function verify
         * @memberof documentation.InitializeResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitializeResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.queue_position != null && message.hasOwnProperty("queue_position"))
                if (!$util.isString(message.queue_position))
                    return "queue_position: string expected";
            if (message.estimated_completion != null && message.hasOwnProperty("estimated_completion")) {
                var error = $root.google.protobuf.Timestamp.verify(message.estimated_completion);
                if (error)
                    return "estimated_completion." + error;
            }
            return null;
        };

        /**
         * Creates an InitializeResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitializeResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitializeResponse} InitializeResponse
         */
        InitializeResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.InitializeResponse)
                return object;
            var message = new $root.documentation.InitializeResponse();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.queue_position != null)
                message.queue_position = String(object.queue_position);
            if (object.estimated_completion != null) {
                if (typeof object.estimated_completion !== "object")
                    throw TypeError(".documentation.InitializeResponse.estimated_completion: object expected");
                message.estimated_completion = $root.google.protobuf.Timestamp.fromObject(object.estimated_completion);
            }
            return message;
        };

        /**
         * Creates a plain object from an InitializeResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.InitializeResponse} message InitializeResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitializeResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.task_id = "";
                object.queue_position = "";
                object.estimated_completion = null;
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.queue_position != null && message.hasOwnProperty("queue_position"))
                object.queue_position = message.queue_position;
            if (message.estimated_completion != null && message.hasOwnProperty("estimated_completion"))
                object.estimated_completion = $root.google.protobuf.Timestamp.toObject(message.estimated_completion, options);
            return object;
        };

        /**
         * Converts this InitializeResponse to JSON.
         * @function toJSON
         * @memberof documentation.InitializeResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitializeResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitializeResponse
         * @function getTypeUrl
         * @memberof documentation.InitializeResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitializeResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitializeResponse";
        };

        return InitializeResponse;
    })();

    documentation.UpdateRequest = (function() {

        /**
         * Properties of an UpdateRequest.
         * @memberof documentation
         * @interface IUpdateRequest
         * @property {string|null} [installation_id] UpdateRequest installation_id
         * @property {string|null} [repository_full_name] UpdateRequest repository_full_name
         * @property {string|null} [commit_sha] UpdateRequest commit_sha
         * @property {string|null} [config_id] UpdateRequest config_id
         */

        /**
         * Constructs a new UpdateRequest.
         * @memberof documentation
         * @classdesc Represents an UpdateRequest.
         * @implements IUpdateRequest
         * @constructor
         * @param {documentation.IUpdateRequest=} [properties] Properties to set
         */
        function UpdateRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateRequest installation_id.
         * @member {string} installation_id
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.installation_id = "";

        /**
         * UpdateRequest repository_full_name.
         * @member {string} repository_full_name
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.repository_full_name = "";

        /**
         * UpdateRequest commit_sha.
         * @member {string} commit_sha
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.commit_sha = "";

        /**
         * UpdateRequest config_id.
         * @member {string|null|undefined} config_id
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.config_id = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(UpdateRequest.prototype, "_config_id", {
            get: $util.oneOfGetter($oneOfFields = ["config_id"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new UpdateRequest instance using the specified properties.
         * @function create
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.IUpdateRequest=} [properties] Properties to set
         * @returns {documentation.UpdateRequest} UpdateRequest instance
         */
        UpdateRequest.create = function create(properties) {
            return new UpdateRequest(properties);
        };

        /**
         * Encodes the specified UpdateRequest message. Does not implicitly {@link documentation.UpdateRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.IUpdateRequest} message UpdateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.installation_id != null && Object.hasOwnProperty.call(message, "installation_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.installation_id);
            if (message.repository_full_name != null && Object.hasOwnProperty.call(message, "repository_full_name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.repository_full_name);
            if (message.commit_sha != null && Object.hasOwnProperty.call(message, "commit_sha"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.commit_sha);
            if (message.config_id != null && Object.hasOwnProperty.call(message, "config_id"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.config_id);
            return writer;
        };

        /**
         * Encodes the specified UpdateRequest message, length delimited. Does not implicitly {@link documentation.UpdateRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.IUpdateRequest} message UpdateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.UpdateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.UpdateRequest} UpdateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.UpdateRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.installation_id = reader.string();
                        break;
                    }
                case 2: {
                        message.repository_full_name = reader.string();
                        break;
                    }
                case 3: {
                        message.commit_sha = reader.string();
                        break;
                    }
                case 4: {
                        message.config_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.UpdateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.UpdateRequest} UpdateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateRequest message.
         * @function verify
         * @memberof documentation.UpdateRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                if (!$util.isString(message.installation_id))
                    return "installation_id: string expected";
            if (message.repository_full_name != null && message.hasOwnProperty("repository_full_name"))
                if (!$util.isString(message.repository_full_name))
                    return "repository_full_name: string expected";
            if (message.commit_sha != null && message.hasOwnProperty("commit_sha"))
                if (!$util.isString(message.commit_sha))
                    return "commit_sha: string expected";
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                properties._config_id = 1;
                if (!$util.isString(message.config_id))
                    return "config_id: string expected";
            }
            return null;
        };

        /**
         * Creates an UpdateRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.UpdateRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.UpdateRequest} UpdateRequest
         */
        UpdateRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.UpdateRequest)
                return object;
            var message = new $root.documentation.UpdateRequest();
            if (object.installation_id != null)
                message.installation_id = String(object.installation_id);
            if (object.repository_full_name != null)
                message.repository_full_name = String(object.repository_full_name);
            if (object.commit_sha != null)
                message.commit_sha = String(object.commit_sha);
            if (object.config_id != null)
                message.config_id = String(object.config_id);
            return message;
        };

        /**
         * Creates a plain object from an UpdateRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.UpdateRequest} message UpdateRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.installation_id = "";
                object.repository_full_name = "";
                object.commit_sha = "";
            }
            if (message.installation_id != null && message.hasOwnProperty("installation_id"))
                object.installation_id = message.installation_id;
            if (message.repository_full_name != null && message.hasOwnProperty("repository_full_name"))
                object.repository_full_name = message.repository_full_name;
            if (message.commit_sha != null && message.hasOwnProperty("commit_sha"))
                object.commit_sha = message.commit_sha;
            if (message.config_id != null && message.hasOwnProperty("config_id")) {
                object.config_id = message.config_id;
                if (options.oneofs)
                    object._config_id = "config_id";
            }
            return object;
        };

        /**
         * Converts this UpdateRequest to JSON.
         * @function toJSON
         * @memberof documentation.UpdateRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateRequest
         * @function getTypeUrl
         * @memberof documentation.UpdateRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.UpdateRequest";
        };

        return UpdateRequest;
    })();

    documentation.UpdateResponse = (function() {

        /**
         * Properties of an UpdateResponse.
         * @memberof documentation
         * @interface IUpdateResponse
         * @property {string|null} [task_id] UpdateResponse task_id
         * @property {string|null} [queue_position] UpdateResponse queue_position
         */

        /**
         * Constructs a new UpdateResponse.
         * @memberof documentation
         * @classdesc Represents an UpdateResponse.
         * @implements IUpdateResponse
         * @constructor
         * @param {documentation.IUpdateResponse=} [properties] Properties to set
         */
        function UpdateResponse(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateResponse task_id.
         * @member {string} task_id
         * @memberof documentation.UpdateResponse
         * @instance
         */
        UpdateResponse.prototype.task_id = "";

        /**
         * UpdateResponse queue_position.
         * @member {string} queue_position
         * @memberof documentation.UpdateResponse
         * @instance
         */
        UpdateResponse.prototype.queue_position = "";

        /**
         * Creates a new UpdateResponse instance using the specified properties.
         * @function create
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.IUpdateResponse=} [properties] Properties to set
         * @returns {documentation.UpdateResponse} UpdateResponse instance
         */
        UpdateResponse.create = function create(properties) {
            return new UpdateResponse(properties);
        };

        /**
         * Encodes the specified UpdateResponse message. Does not implicitly {@link documentation.UpdateResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.IUpdateResponse} message UpdateResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.queue_position != null && Object.hasOwnProperty.call(message, "queue_position"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.queue_position);
            return writer;
        };

        /**
         * Encodes the specified UpdateResponse message, length delimited. Does not implicitly {@link documentation.UpdateResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.IUpdateResponse} message UpdateResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.UpdateResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.UpdateResponse} UpdateResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.UpdateResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.queue_position = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.UpdateResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.UpdateResponse} UpdateResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateResponse message.
         * @function verify
         * @memberof documentation.UpdateResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.queue_position != null && message.hasOwnProperty("queue_position"))
                if (!$util.isString(message.queue_position))
                    return "queue_position: string expected";
            return null;
        };

        /**
         * Creates an UpdateResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.UpdateResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.UpdateResponse} UpdateResponse
         */
        UpdateResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.UpdateResponse)
                return object;
            var message = new $root.documentation.UpdateResponse();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.queue_position != null)
                message.queue_position = String(object.queue_position);
            return message;
        };

        /**
         * Creates a plain object from an UpdateResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.UpdateResponse} message UpdateResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.task_id = "";
                object.queue_position = "";
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.queue_position != null && message.hasOwnProperty("queue_position"))
                object.queue_position = message.queue_position;
            return object;
        };

        /**
         * Converts this UpdateResponse to JSON.
         * @function toJSON
         * @memberof documentation.UpdateResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateResponse
         * @function getTypeUrl
         * @memberof documentation.UpdateResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.UpdateResponse";
        };

        return UpdateResponse;
    })();

    documentation.TaskStatusRequest = (function() {

        /**
         * Properties of a TaskStatusRequest.
         * @memberof documentation
         * @interface ITaskStatusRequest
         * @property {string|null} [task_id] TaskStatusRequest task_id
         */

        /**
         * Constructs a new TaskStatusRequest.
         * @memberof documentation
         * @classdesc Represents a TaskStatusRequest.
         * @implements ITaskStatusRequest
         * @constructor
         * @param {documentation.ITaskStatusRequest=} [properties] Properties to set
         */
        function TaskStatusRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskStatusRequest task_id.
         * @member {string} task_id
         * @memberof documentation.TaskStatusRequest
         * @instance
         */
        TaskStatusRequest.prototype.task_id = "";

        /**
         * Creates a new TaskStatusRequest instance using the specified properties.
         * @function create
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.ITaskStatusRequest=} [properties] Properties to set
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest instance
         */
        TaskStatusRequest.create = function create(properties) {
            return new TaskStatusRequest(properties);
        };

        /**
         * Encodes the specified TaskStatusRequest message. Does not implicitly {@link documentation.TaskStatusRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.ITaskStatusRequest} message TaskStatusRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            return writer;
        };

        /**
         * Encodes the specified TaskStatusRequest message, length delimited. Does not implicitly {@link documentation.TaskStatusRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.ITaskStatusRequest} message TaskStatusRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskStatusRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskStatusRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskStatusRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskStatusRequest message.
         * @function verify
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskStatusRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            return null;
        };

        /**
         * Creates a TaskStatusRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest
         */
        TaskStatusRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.TaskStatusRequest)
                return object;
            var message = new $root.documentation.TaskStatusRequest();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            return message;
        };

        /**
         * Creates a plain object from a TaskStatusRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.TaskStatusRequest} message TaskStatusRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskStatusRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.task_id = "";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            return object;
        };

        /**
         * Converts this TaskStatusRequest to JSON.
         * @function toJSON
         * @memberof documentation.TaskStatusRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskStatusRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskStatusRequest
         * @function getTypeUrl
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskStatusRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskStatusRequest";
        };

        return TaskStatusRequest;
    })();

    documentation.TaskStatusResponse = (function() {

        /**
         * Properties of a TaskStatusResponse.
         * @memberof documentation
         * @interface ITaskStatusResponse
         * @property {string|null} [task_id] TaskStatusResponse task_id
         * @property {documentation.TaskResult.TaskStatus|null} [status] TaskStatusResponse status
         * @property {number|null} [progress_percentage] TaskStatusResponse progress_percentage
         * @property {google.protobuf.ITimestamp|null} [estimated_completion] TaskStatusResponse estimated_completion
         * @property {Array.<string>|null} [current_operations] TaskStatusResponse current_operations
         * @property {documentation.ITaskResult|null} [result] TaskStatusResponse result
         */

        /**
         * Constructs a new TaskStatusResponse.
         * @memberof documentation
         * @classdesc Represents a TaskStatusResponse.
         * @implements ITaskStatusResponse
         * @constructor
         * @param {documentation.ITaskStatusResponse=} [properties] Properties to set
         */
        function TaskStatusResponse(properties) {
            this.current_operations = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskStatusResponse task_id.
         * @member {string} task_id
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.task_id = "";

        /**
         * TaskStatusResponse status.
         * @member {documentation.TaskResult.TaskStatus} status
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.status = 0;

        /**
         * TaskStatusResponse progress_percentage.
         * @member {number} progress_percentage
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.progress_percentage = 0;

        /**
         * TaskStatusResponse estimated_completion.
         * @member {google.protobuf.ITimestamp|null|undefined} estimated_completion
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.estimated_completion = null;

        /**
         * TaskStatusResponse current_operations.
         * @member {Array.<string>} current_operations
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.current_operations = $util.emptyArray;

        /**
         * TaskStatusResponse result.
         * @member {documentation.ITaskResult|null|undefined} result
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.result = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(TaskStatusResponse.prototype, "_result", {
            get: $util.oneOfGetter($oneOfFields = ["result"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new TaskStatusResponse instance using the specified properties.
         * @function create
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.ITaskStatusResponse=} [properties] Properties to set
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse instance
         */
        TaskStatusResponse.create = function create(properties) {
            return new TaskStatusResponse(properties);
        };

        /**
         * Encodes the specified TaskStatusResponse message. Does not implicitly {@link documentation.TaskStatusResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.ITaskStatusResponse} message TaskStatusResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.status);
            if (message.progress_percentage != null && Object.hasOwnProperty.call(message, "progress_percentage"))
                writer.uint32(/* id 3, wireType 1 =*/25).double(message.progress_percentage);
            if (message.estimated_completion != null && Object.hasOwnProperty.call(message, "estimated_completion"))
                $root.google.protobuf.Timestamp.encode(message.estimated_completion, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.current_operations != null && message.current_operations.length)
                for (var i = 0; i < message.current_operations.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.current_operations[i]);
            if (message.result != null && Object.hasOwnProperty.call(message, "result"))
                $root.documentation.TaskResult.encode(message.result, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TaskStatusResponse message, length delimited. Does not implicitly {@link documentation.TaskStatusResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.ITaskStatusResponse} message TaskStatusResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskStatusResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskStatusResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.status = reader.int32();
                        break;
                    }
                case 3: {
                        message.progress_percentage = reader.double();
                        break;
                    }
                case 4: {
                        message.estimated_completion = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        if (!(message.current_operations && message.current_operations.length))
                            message.current_operations = [];
                        message.current_operations.push(reader.string());
                        break;
                    }
                case 6: {
                        message.result = $root.documentation.TaskResult.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskStatusResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskStatusResponse message.
         * @function verify
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskStatusResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.progress_percentage != null && message.hasOwnProperty("progress_percentage"))
                if (typeof message.progress_percentage !== "number")
                    return "progress_percentage: number expected";
            if (message.estimated_completion != null && message.hasOwnProperty("estimated_completion")) {
                var error = $root.google.protobuf.Timestamp.verify(message.estimated_completion);
                if (error)
                    return "estimated_completion." + error;
            }
            if (message.current_operations != null && message.hasOwnProperty("current_operations")) {
                if (!Array.isArray(message.current_operations))
                    return "current_operations: array expected";
                for (var i = 0; i < message.current_operations.length; ++i)
                    if (!$util.isString(message.current_operations[i]))
                        return "current_operations: string[] expected";
            }
            if (message.result != null && message.hasOwnProperty("result")) {
                properties._result = 1;
                {
                    var error = $root.documentation.TaskResult.verify(message.result);
                    if (error)
                        return "result." + error;
                }
            }
            return null;
        };

        /**
         * Creates a TaskStatusResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse
         */
        TaskStatusResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.TaskStatusResponse)
                return object;
            var message = new $root.documentation.TaskStatusResponse();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "SUCCESS":
            case 0:
                message.status = 0;
                break;
            case "PARTIAL_SUCCESS":
            case 1:
                message.status = 1;
                break;
            case "FAILED":
            case 2:
                message.status = 2;
                break;
            case "CANCELLED":
            case 3:
                message.status = 3;
                break;
            case "TIMEOUT":
            case 4:
                message.status = 4;
                break;
            }
            if (object.progress_percentage != null)
                message.progress_percentage = Number(object.progress_percentage);
            if (object.estimated_completion != null) {
                if (typeof object.estimated_completion !== "object")
                    throw TypeError(".documentation.TaskStatusResponse.estimated_completion: object expected");
                message.estimated_completion = $root.google.protobuf.Timestamp.fromObject(object.estimated_completion);
            }
            if (object.current_operations) {
                if (!Array.isArray(object.current_operations))
                    throw TypeError(".documentation.TaskStatusResponse.current_operations: array expected");
                message.current_operations = [];
                for (var i = 0; i < object.current_operations.length; ++i)
                    message.current_operations[i] = String(object.current_operations[i]);
            }
            if (object.result != null) {
                if (typeof object.result !== "object")
                    throw TypeError(".documentation.TaskStatusResponse.result: object expected");
                message.result = $root.documentation.TaskResult.fromObject(object.result);
            }
            return message;
        };

        /**
         * Creates a plain object from a TaskStatusResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.TaskStatusResponse} message TaskStatusResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskStatusResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.current_operations = [];
            if (options.defaults) {
                object.task_id = "";
                object.status = options.enums === String ? "SUCCESS" : 0;
                object.progress_percentage = 0;
                object.estimated_completion = null;
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.TaskResult.TaskStatus[message.status] === undefined ? message.status : $root.documentation.TaskResult.TaskStatus[message.status] : message.status;
            if (message.progress_percentage != null && message.hasOwnProperty("progress_percentage"))
                object.progress_percentage = options.json && !isFinite(message.progress_percentage) ? String(message.progress_percentage) : message.progress_percentage;
            if (message.estimated_completion != null && message.hasOwnProperty("estimated_completion"))
                object.estimated_completion = $root.google.protobuf.Timestamp.toObject(message.estimated_completion, options);
            if (message.current_operations && message.current_operations.length) {
                object.current_operations = [];
                for (var j = 0; j < message.current_operations.length; ++j)
                    object.current_operations[j] = message.current_operations[j];
            }
            if (message.result != null && message.hasOwnProperty("result")) {
                object.result = $root.documentation.TaskResult.toObject(message.result, options);
                if (options.oneofs)
                    object._result = "result";
            }
            return object;
        };

        /**
         * Converts this TaskStatusResponse to JSON.
         * @function toJSON
         * @memberof documentation.TaskStatusResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskStatusResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskStatusResponse
         * @function getTypeUrl
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskStatusResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskStatusResponse";
        };

        return TaskStatusResponse;
    })();

    documentation.CancelTaskRequest = (function() {

        /**
         * Properties of a CancelTaskRequest.
         * @memberof documentation
         * @interface ICancelTaskRequest
         * @property {string|null} [task_id] CancelTaskRequest task_id
         */

        /**
         * Constructs a new CancelTaskRequest.
         * @memberof documentation
         * @classdesc Represents a CancelTaskRequest.
         * @implements ICancelTaskRequest
         * @constructor
         * @param {documentation.ICancelTaskRequest=} [properties] Properties to set
         */
        function CancelTaskRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CancelTaskRequest task_id.
         * @member {string} task_id
         * @memberof documentation.CancelTaskRequest
         * @instance
         */
        CancelTaskRequest.prototype.task_id = "";

        /**
         * Creates a new CancelTaskRequest instance using the specified properties.
         * @function create
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.ICancelTaskRequest=} [properties] Properties to set
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest instance
         */
        CancelTaskRequest.create = function create(properties) {
            return new CancelTaskRequest(properties);
        };

        /**
         * Encodes the specified CancelTaskRequest message. Does not implicitly {@link documentation.CancelTaskRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.ICancelTaskRequest} message CancelTaskRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            return writer;
        };

        /**
         * Encodes the specified CancelTaskRequest message, length delimited. Does not implicitly {@link documentation.CancelTaskRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.ICancelTaskRequest} message CancelTaskRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CancelTaskRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CancelTaskRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CancelTaskRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CancelTaskRequest message.
         * @function verify
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CancelTaskRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            return null;
        };

        /**
         * Creates a CancelTaskRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest
         */
        CancelTaskRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.CancelTaskRequest)
                return object;
            var message = new $root.documentation.CancelTaskRequest();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            return message;
        };

        /**
         * Creates a plain object from a CancelTaskRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.CancelTaskRequest} message CancelTaskRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CancelTaskRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.task_id = "";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            return object;
        };

        /**
         * Converts this CancelTaskRequest to JSON.
         * @function toJSON
         * @memberof documentation.CancelTaskRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CancelTaskRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CancelTaskRequest
         * @function getTypeUrl
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CancelTaskRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CancelTaskRequest";
        };

        return CancelTaskRequest;
    })();

    documentation.CancelTaskResponse = (function() {

        /**
         * Properties of a CancelTaskResponse.
         * @memberof documentation
         * @interface ICancelTaskResponse
         * @property {boolean|null} [success] CancelTaskResponse success
         * @property {string|null} [message] CancelTaskResponse message
         */

        /**
         * Constructs a new CancelTaskResponse.
         * @memberof documentation
         * @classdesc Represents a CancelTaskResponse.
         * @implements ICancelTaskResponse
         * @constructor
         * @param {documentation.ICancelTaskResponse=} [properties] Properties to set
         */
        function CancelTaskResponse(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CancelTaskResponse success.
         * @member {boolean} success
         * @memberof documentation.CancelTaskResponse
         * @instance
         */
        CancelTaskResponse.prototype.success = false;

        /**
         * CancelTaskResponse message.
         * @member {string} message
         * @memberof documentation.CancelTaskResponse
         * @instance
         */
        CancelTaskResponse.prototype.message = "";

        /**
         * Creates a new CancelTaskResponse instance using the specified properties.
         * @function create
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.ICancelTaskResponse=} [properties] Properties to set
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse instance
         */
        CancelTaskResponse.create = function create(properties) {
            return new CancelTaskResponse(properties);
        };

        /**
         * Encodes the specified CancelTaskResponse message. Does not implicitly {@link documentation.CancelTaskResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.ICancelTaskResponse} message CancelTaskResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified CancelTaskResponse message, length delimited. Does not implicitly {@link documentation.CancelTaskResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.ICancelTaskResponse} message CancelTaskResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CancelTaskResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskResponse.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CancelTaskResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.success = reader.bool();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CancelTaskResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CancelTaskResponse message.
         * @function verify
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CancelTaskResponse.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.success != null && message.hasOwnProperty("success"))
                if (typeof message.success !== "boolean")
                    return "success: boolean expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates a CancelTaskResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse
         */
        CancelTaskResponse.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.CancelTaskResponse)
                return object;
            var message = new $root.documentation.CancelTaskResponse();
            if (object.success != null)
                message.success = Boolean(object.success);
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from a CancelTaskResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.CancelTaskResponse} message CancelTaskResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CancelTaskResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.success = false;
                object.message = "";
            }
            if (message.success != null && message.hasOwnProperty("success"))
                object.success = message.success;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this CancelTaskResponse to JSON.
         * @function toJSON
         * @memberof documentation.CancelTaskResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CancelTaskResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CancelTaskResponse
         * @function getTypeUrl
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CancelTaskResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CancelTaskResponse";
        };

        return CancelTaskResponse;
    })();

    documentation.WebhookEvent = (function() {

        /**
         * Properties of a WebhookEvent.
         * @memberof documentation
         * @interface IWebhookEvent
         * @property {string|null} [event_type] WebhookEvent event_type
         * @property {string|null} [delivery_id] WebhookEvent delivery_id
         * @property {string|null} [signature] WebhookEvent signature
         * @property {Uint8Array|null} [raw_payload] WebhookEvent raw_payload
         * @property {google.protobuf.ITimestamp|null} [received_at] WebhookEvent received_at
         */

        /**
         * Constructs a new WebhookEvent.
         * @memberof documentation
         * @classdesc Represents a WebhookEvent.
         * @implements IWebhookEvent
         * @constructor
         * @param {documentation.IWebhookEvent=} [properties] Properties to set
         */
        function WebhookEvent(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * WebhookEvent event_type.
         * @member {string} event_type
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.event_type = "";

        /**
         * WebhookEvent delivery_id.
         * @member {string} delivery_id
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.delivery_id = "";

        /**
         * WebhookEvent signature.
         * @member {string} signature
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.signature = "";

        /**
         * WebhookEvent raw_payload.
         * @member {Uint8Array} raw_payload
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.raw_payload = $util.newBuffer([]);

        /**
         * WebhookEvent received_at.
         * @member {google.protobuf.ITimestamp|null|undefined} received_at
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.received_at = null;

        /**
         * Creates a new WebhookEvent instance using the specified properties.
         * @function create
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.IWebhookEvent=} [properties] Properties to set
         * @returns {documentation.WebhookEvent} WebhookEvent instance
         */
        WebhookEvent.create = function create(properties) {
            return new WebhookEvent(properties);
        };

        /**
         * Encodes the specified WebhookEvent message. Does not implicitly {@link documentation.WebhookEvent.verify|verify} messages.
         * @function encode
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.IWebhookEvent} message WebhookEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WebhookEvent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.event_type != null && Object.hasOwnProperty.call(message, "event_type"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.event_type);
            if (message.delivery_id != null && Object.hasOwnProperty.call(message, "delivery_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.delivery_id);
            if (message.signature != null && Object.hasOwnProperty.call(message, "signature"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.signature);
            if (message.raw_payload != null && Object.hasOwnProperty.call(message, "raw_payload"))
                writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.raw_payload);
            if (message.received_at != null && Object.hasOwnProperty.call(message, "received_at"))
                $root.google.protobuf.Timestamp.encode(message.received_at, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified WebhookEvent message, length delimited. Does not implicitly {@link documentation.WebhookEvent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.IWebhookEvent} message WebhookEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WebhookEvent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a WebhookEvent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.WebhookEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.WebhookEvent} WebhookEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WebhookEvent.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.WebhookEvent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.event_type = reader.string();
                        break;
                    }
                case 2: {
                        message.delivery_id = reader.string();
                        break;
                    }
                case 3: {
                        message.signature = reader.string();
                        break;
                    }
                case 4: {
                        message.raw_payload = reader.bytes();
                        break;
                    }
                case 5: {
                        message.received_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a WebhookEvent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.WebhookEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.WebhookEvent} WebhookEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WebhookEvent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a WebhookEvent message.
         * @function verify
         * @memberof documentation.WebhookEvent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        WebhookEvent.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.event_type != null && message.hasOwnProperty("event_type"))
                if (!$util.isString(message.event_type))
                    return "event_type: string expected";
            if (message.delivery_id != null && message.hasOwnProperty("delivery_id"))
                if (!$util.isString(message.delivery_id))
                    return "delivery_id: string expected";
            if (message.signature != null && message.hasOwnProperty("signature"))
                if (!$util.isString(message.signature))
                    return "signature: string expected";
            if (message.raw_payload != null && message.hasOwnProperty("raw_payload"))
                if (!(message.raw_payload && typeof message.raw_payload.length === "number" || $util.isString(message.raw_payload)))
                    return "raw_payload: buffer expected";
            if (message.received_at != null && message.hasOwnProperty("received_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.received_at);
                if (error)
                    return "received_at." + error;
            }
            return null;
        };

        /**
         * Creates a WebhookEvent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.WebhookEvent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.WebhookEvent} WebhookEvent
         */
        WebhookEvent.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.WebhookEvent)
                return object;
            var message = new $root.documentation.WebhookEvent();
            if (object.event_type != null)
                message.event_type = String(object.event_type);
            if (object.delivery_id != null)
                message.delivery_id = String(object.delivery_id);
            if (object.signature != null)
                message.signature = String(object.signature);
            if (object.raw_payload != null)
                if (typeof object.raw_payload === "string")
                    $util.base64.decode(object.raw_payload, message.raw_payload = $util.newBuffer($util.base64.length(object.raw_payload)), 0);
                else if (object.raw_payload.length >= 0)
                    message.raw_payload = object.raw_payload;
            if (object.received_at != null) {
                if (typeof object.received_at !== "object")
                    throw TypeError(".documentation.WebhookEvent.received_at: object expected");
                message.received_at = $root.google.protobuf.Timestamp.fromObject(object.received_at);
            }
            return message;
        };

        /**
         * Creates a plain object from a WebhookEvent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.WebhookEvent} message WebhookEvent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        WebhookEvent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.event_type = "";
                object.delivery_id = "";
                object.signature = "";
                if (options.bytes === String)
                    object.raw_payload = "";
                else {
                    object.raw_payload = [];
                    if (options.bytes !== Array)
                        object.raw_payload = $util.newBuffer(object.raw_payload);
                }
                object.received_at = null;
            }
            if (message.event_type != null && message.hasOwnProperty("event_type"))
                object.event_type = message.event_type;
            if (message.delivery_id != null && message.hasOwnProperty("delivery_id"))
                object.delivery_id = message.delivery_id;
            if (message.signature != null && message.hasOwnProperty("signature"))
                object.signature = message.signature;
            if (message.raw_payload != null && message.hasOwnProperty("raw_payload"))
                object.raw_payload = options.bytes === String ? $util.base64.encode(message.raw_payload, 0, message.raw_payload.length) : options.bytes === Array ? Array.prototype.slice.call(message.raw_payload) : message.raw_payload;
            if (message.received_at != null && message.hasOwnProperty("received_at"))
                object.received_at = $root.google.protobuf.Timestamp.toObject(message.received_at, options);
            return object;
        };

        /**
         * Converts this WebhookEvent to JSON.
         * @function toJSON
         * @memberof documentation.WebhookEvent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        WebhookEvent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for WebhookEvent
         * @function getTypeUrl
         * @memberof documentation.WebhookEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        WebhookEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.WebhookEvent";
        };

        return WebhookEvent;
    })();

    documentation.PushEvent = (function() {

        /**
         * Properties of a PushEvent.
         * @memberof documentation
         * @interface IPushEvent
         * @property {string|null} [ref] PushEvent ref
         * @property {string|null} [before] PushEvent before
         * @property {string|null} [after] PushEvent after
         * @property {Array.<documentation.ICommit>|null} [commits] PushEvent commits
         * @property {documentation.IRepository|null} [repository] PushEvent repository
         * @property {documentation.IUser|null} [sender] PushEvent sender
         * @property {documentation.IInstallation|null} [installation] PushEvent installation
         */

        /**
         * Constructs a new PushEvent.
         * @memberof documentation
         * @classdesc Represents a PushEvent.
         * @implements IPushEvent
         * @constructor
         * @param {documentation.IPushEvent=} [properties] Properties to set
         */
        function PushEvent(properties) {
            this.commits = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PushEvent ref.
         * @member {string} ref
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.ref = "";

        /**
         * PushEvent before.
         * @member {string} before
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.before = "";

        /**
         * PushEvent after.
         * @member {string} after
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.after = "";

        /**
         * PushEvent commits.
         * @member {Array.<documentation.ICommit>} commits
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.commits = $util.emptyArray;

        /**
         * PushEvent repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.repository = null;

        /**
         * PushEvent sender.
         * @member {documentation.IUser|null|undefined} sender
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.sender = null;

        /**
         * PushEvent installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.installation = null;

        /**
         * Creates a new PushEvent instance using the specified properties.
         * @function create
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.IPushEvent=} [properties] Properties to set
         * @returns {documentation.PushEvent} PushEvent instance
         */
        PushEvent.create = function create(properties) {
            return new PushEvent(properties);
        };

        /**
         * Encodes the specified PushEvent message. Does not implicitly {@link documentation.PushEvent.verify|verify} messages.
         * @function encode
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.IPushEvent} message PushEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PushEvent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ref != null && Object.hasOwnProperty.call(message, "ref"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.ref);
            if (message.before != null && Object.hasOwnProperty.call(message, "before"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.before);
            if (message.after != null && Object.hasOwnProperty.call(message, "after"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.after);
            if (message.commits != null && message.commits.length)
                for (var i = 0; i < message.commits.length; ++i)
                    $root.documentation.Commit.encode(message.commits[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.sender != null && Object.hasOwnProperty.call(message, "sender"))
                $root.documentation.User.encode(message.sender, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PushEvent message, length delimited. Does not implicitly {@link documentation.PushEvent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.IPushEvent} message PushEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PushEvent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PushEvent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.PushEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.PushEvent} PushEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PushEvent.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.PushEvent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.ref = reader.string();
                        break;
                    }
                case 2: {
                        message.before = reader.string();
                        break;
                    }
                case 3: {
                        message.after = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.commits && message.commits.length))
                            message.commits = [];
                        message.commits.push($root.documentation.Commit.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.sender = $root.documentation.User.decode(reader, reader.uint32());
                        break;
                    }
                case 7: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PushEvent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.PushEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.PushEvent} PushEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PushEvent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PushEvent message.
         * @function verify
         * @memberof documentation.PushEvent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PushEvent.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.ref != null && message.hasOwnProperty("ref"))
                if (!$util.isString(message.ref))
                    return "ref: string expected";
            if (message.before != null && message.hasOwnProperty("before"))
                if (!$util.isString(message.before))
                    return "before: string expected";
            if (message.after != null && message.hasOwnProperty("after"))
                if (!$util.isString(message.after))
                    return "after: string expected";
            if (message.commits != null && message.hasOwnProperty("commits")) {
                if (!Array.isArray(message.commits))
                    return "commits: array expected";
                for (var i = 0; i < message.commits.length; ++i) {
                    var error = $root.documentation.Commit.verify(message.commits[i]);
                    if (error)
                        return "commits." + error;
                }
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.sender != null && message.hasOwnProperty("sender")) {
                var error = $root.documentation.User.verify(message.sender);
                if (error)
                    return "sender." + error;
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation);
                if (error)
                    return "installation." + error;
            }
            return null;
        };

        /**
         * Creates a PushEvent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.PushEvent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.PushEvent} PushEvent
         */
        PushEvent.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.PushEvent)
                return object;
            var message = new $root.documentation.PushEvent();
            if (object.ref != null)
                message.ref = String(object.ref);
            if (object.before != null)
                message.before = String(object.before);
            if (object.after != null)
                message.after = String(object.after);
            if (object.commits) {
                if (!Array.isArray(object.commits))
                    throw TypeError(".documentation.PushEvent.commits: array expected");
                message.commits = [];
                for (var i = 0; i < object.commits.length; ++i) {
                    if (typeof object.commits[i] !== "object")
                        throw TypeError(".documentation.PushEvent.commits: object expected");
                    message.commits[i] = $root.documentation.Commit.fromObject(object.commits[i]);
                }
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.PushEvent.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.sender != null) {
                if (typeof object.sender !== "object")
                    throw TypeError(".documentation.PushEvent.sender: object expected");
                message.sender = $root.documentation.User.fromObject(object.sender);
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.PushEvent.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation);
            }
            return message;
        };

        /**
         * Creates a plain object from a PushEvent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.PushEvent} message PushEvent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PushEvent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.commits = [];
            if (options.defaults) {
                object.ref = "";
                object.before = "";
                object.after = "";
                object.repository = null;
                object.sender = null;
                object.installation = null;
            }
            if (message.ref != null && message.hasOwnProperty("ref"))
                object.ref = message.ref;
            if (message.before != null && message.hasOwnProperty("before"))
                object.before = message.before;
            if (message.after != null && message.hasOwnProperty("after"))
                object.after = message.after;
            if (message.commits && message.commits.length) {
                object.commits = [];
                for (var j = 0; j < message.commits.length; ++j)
                    object.commits[j] = $root.documentation.Commit.toObject(message.commits[j], options);
            }
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.sender != null && message.hasOwnProperty("sender"))
                object.sender = $root.documentation.User.toObject(message.sender, options);
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            return object;
        };

        /**
         * Converts this PushEvent to JSON.
         * @function toJSON
         * @memberof documentation.PushEvent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PushEvent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PushEvent
         * @function getTypeUrl
         * @memberof documentation.PushEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PushEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.PushEvent";
        };

        return PushEvent;
    })();

    documentation.InstallationEvent = (function() {

        /**
         * Properties of an InstallationEvent.
         * @memberof documentation
         * @interface IInstallationEvent
         * @property {documentation.InstallationEvent.Action|null} [action] InstallationEvent action
         * @property {Array.<documentation.IRepository>|null} [repositories] InstallationEvent repositories
         * @property {documentation.IInstallation|null} [installation] InstallationEvent installation
         * @property {documentation.IUser|null} [sender] InstallationEvent sender
         */

        /**
         * Constructs a new InstallationEvent.
         * @memberof documentation
         * @classdesc Represents an InstallationEvent.
         * @implements IInstallationEvent
         * @constructor
         * @param {documentation.IInstallationEvent=} [properties] Properties to set
         */
        function InstallationEvent(properties) {
            this.repositories = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InstallationEvent action.
         * @member {documentation.InstallationEvent.Action} action
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.action = 0;

        /**
         * InstallationEvent repositories.
         * @member {Array.<documentation.IRepository>} repositories
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.repositories = $util.emptyArray;

        /**
         * InstallationEvent installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.installation = null;

        /**
         * InstallationEvent sender.
         * @member {documentation.IUser|null|undefined} sender
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.sender = null;

        /**
         * Creates a new InstallationEvent instance using the specified properties.
         * @function create
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.IInstallationEvent=} [properties] Properties to set
         * @returns {documentation.InstallationEvent} InstallationEvent instance
         */
        InstallationEvent.create = function create(properties) {
            return new InstallationEvent(properties);
        };

        /**
         * Encodes the specified InstallationEvent message. Does not implicitly {@link documentation.InstallationEvent.verify|verify} messages.
         * @function encode
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.IInstallationEvent} message InstallationEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InstallationEvent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.action != null && Object.hasOwnProperty.call(message, "action"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.action);
            if (message.repositories != null && message.repositories.length)
                for (var i = 0; i < message.repositories.length; ++i)
                    $root.documentation.Repository.encode(message.repositories[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.sender != null && Object.hasOwnProperty.call(message, "sender"))
                $root.documentation.User.encode(message.sender, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified InstallationEvent message, length delimited. Does not implicitly {@link documentation.InstallationEvent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.IInstallationEvent} message InstallationEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InstallationEvent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InstallationEvent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InstallationEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InstallationEvent} InstallationEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InstallationEvent.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InstallationEvent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.action = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.repositories && message.repositories.length))
                            message.repositories = [];
                        message.repositories.push($root.documentation.Repository.decode(reader, reader.uint32()));
                        break;
                    }
                case 3: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        message.sender = $root.documentation.User.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InstallationEvent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InstallationEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InstallationEvent} InstallationEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InstallationEvent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InstallationEvent message.
         * @function verify
         * @memberof documentation.InstallationEvent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InstallationEvent.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.action != null && message.hasOwnProperty("action"))
                switch (message.action) {
                default:
                    return "action: enum value expected";
                case 0:
                case 1:
                    break;
                }
            if (message.repositories != null && message.hasOwnProperty("repositories")) {
                if (!Array.isArray(message.repositories))
                    return "repositories: array expected";
                for (var i = 0; i < message.repositories.length; ++i) {
                    var error = $root.documentation.Repository.verify(message.repositories[i]);
                    if (error)
                        return "repositories." + error;
                }
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation);
                if (error)
                    return "installation." + error;
            }
            if (message.sender != null && message.hasOwnProperty("sender")) {
                var error = $root.documentation.User.verify(message.sender);
                if (error)
                    return "sender." + error;
            }
            return null;
        };

        /**
         * Creates an InstallationEvent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InstallationEvent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InstallationEvent} InstallationEvent
         */
        InstallationEvent.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.InstallationEvent)
                return object;
            var message = new $root.documentation.InstallationEvent();
            switch (object.action) {
            default:
                if (typeof object.action === "number") {
                    message.action = object.action;
                    break;
                }
                break;
            case "CREATED":
            case 0:
                message.action = 0;
                break;
            case "DELETED":
            case 1:
                message.action = 1;
                break;
            }
            if (object.repositories) {
                if (!Array.isArray(object.repositories))
                    throw TypeError(".documentation.InstallationEvent.repositories: array expected");
                message.repositories = [];
                for (var i = 0; i < object.repositories.length; ++i) {
                    if (typeof object.repositories[i] !== "object")
                        throw TypeError(".documentation.InstallationEvent.repositories: object expected");
                    message.repositories[i] = $root.documentation.Repository.fromObject(object.repositories[i]);
                }
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.InstallationEvent.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation);
            }
            if (object.sender != null) {
                if (typeof object.sender !== "object")
                    throw TypeError(".documentation.InstallationEvent.sender: object expected");
                message.sender = $root.documentation.User.fromObject(object.sender);
            }
            return message;
        };

        /**
         * Creates a plain object from an InstallationEvent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.InstallationEvent} message InstallationEvent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InstallationEvent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.repositories = [];
            if (options.defaults) {
                object.action = options.enums === String ? "CREATED" : 0;
                object.installation = null;
                object.sender = null;
            }
            if (message.action != null && message.hasOwnProperty("action"))
                object.action = options.enums === String ? $root.documentation.InstallationEvent.Action[message.action] === undefined ? message.action : $root.documentation.InstallationEvent.Action[message.action] : message.action;
            if (message.repositories && message.repositories.length) {
                object.repositories = [];
                for (var j = 0; j < message.repositories.length; ++j)
                    object.repositories[j] = $root.documentation.Repository.toObject(message.repositories[j], options);
            }
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.sender != null && message.hasOwnProperty("sender"))
                object.sender = $root.documentation.User.toObject(message.sender, options);
            return object;
        };

        /**
         * Converts this InstallationEvent to JSON.
         * @function toJSON
         * @memberof documentation.InstallationEvent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InstallationEvent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InstallationEvent
         * @function getTypeUrl
         * @memberof documentation.InstallationEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InstallationEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InstallationEvent";
        };

        /**
         * Action enum.
         * @name documentation.InstallationEvent.Action
         * @enum {number}
         * @property {number} CREATED=0 CREATED value
         * @property {number} DELETED=1 DELETED value
         */
        InstallationEvent.Action = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "CREATED"] = 0;
            values[valuesById[1] = "DELETED"] = 1;
            return values;
        })();

        return InstallationEvent;
    })();

    documentation.FileToCommit = (function() {

        /**
         * Properties of a FileToCommit.
         * @memberof documentation
         * @interface IFileToCommit
         * @property {string|null} [path] FileToCommit path
         * @property {string|null} [content] FileToCommit content
         * @property {string|null} [encoding] FileToCommit encoding
         * @property {boolean|null} [create_if_missing] FileToCommit create_if_missing
         * @property {string|null} [sha] FileToCommit sha
         */

        /**
         * Constructs a new FileToCommit.
         * @memberof documentation
         * @classdesc Represents a FileToCommit.
         * @implements IFileToCommit
         * @constructor
         * @param {documentation.IFileToCommit=} [properties] Properties to set
         */
        function FileToCommit(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileToCommit path.
         * @member {string} path
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.path = "";

        /**
         * FileToCommit content.
         * @member {string} content
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.content = "";

        /**
         * FileToCommit encoding.
         * @member {string} encoding
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.encoding = "";

        /**
         * FileToCommit create_if_missing.
         * @member {boolean} create_if_missing
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.create_if_missing = false;

        /**
         * FileToCommit sha.
         * @member {string|null|undefined} sha
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.sha = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileToCommit.prototype, "_sha", {
            get: $util.oneOfGetter($oneOfFields = ["sha"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileToCommit instance using the specified properties.
         * @function create
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.IFileToCommit=} [properties] Properties to set
         * @returns {documentation.FileToCommit} FileToCommit instance
         */
        FileToCommit.create = function create(properties) {
            return new FileToCommit(properties);
        };

        /**
         * Encodes the specified FileToCommit message. Does not implicitly {@link documentation.FileToCommit.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.IFileToCommit} message FileToCommit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileToCommit.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.encoding != null && Object.hasOwnProperty.call(message, "encoding"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.encoding);
            if (message.create_if_missing != null && Object.hasOwnProperty.call(message, "create_if_missing"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.create_if_missing);
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.sha);
            return writer;
        };

        /**
         * Encodes the specified FileToCommit message, length delimited. Does not implicitly {@link documentation.FileToCommit.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.IFileToCommit} message FileToCommit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileToCommit.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileToCommit message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileToCommit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileToCommit} FileToCommit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileToCommit.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileToCommit();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.encoding = reader.string();
                        break;
                    }
                case 4: {
                        message.create_if_missing = reader.bool();
                        break;
                    }
                case 5: {
                        message.sha = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileToCommit message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileToCommit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileToCommit} FileToCommit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileToCommit.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileToCommit message.
         * @function verify
         * @memberof documentation.FileToCommit
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileToCommit.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                if (!$util.isString(message.encoding))
                    return "encoding: string expected";
            if (message.create_if_missing != null && message.hasOwnProperty("create_if_missing"))
                if (typeof message.create_if_missing !== "boolean")
                    return "create_if_missing: boolean expected";
            if (message.sha != null && message.hasOwnProperty("sha")) {
                properties._sha = 1;
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            }
            return null;
        };

        /**
         * Creates a FileToCommit message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileToCommit
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileToCommit} FileToCommit
         */
        FileToCommit.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.FileToCommit)
                return object;
            var message = new $root.documentation.FileToCommit();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            if (object.encoding != null)
                message.encoding = String(object.encoding);
            if (object.create_if_missing != null)
                message.create_if_missing = Boolean(object.create_if_missing);
            if (object.sha != null)
                message.sha = String(object.sha);
            return message;
        };

        /**
         * Creates a plain object from a FileToCommit message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.FileToCommit} message FileToCommit
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileToCommit.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.encoding = "";
                object.create_if_missing = false;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                object.encoding = message.encoding;
            if (message.create_if_missing != null && message.hasOwnProperty("create_if_missing"))
                object.create_if_missing = message.create_if_missing;
            if (message.sha != null && message.hasOwnProperty("sha")) {
                object.sha = message.sha;
                if (options.oneofs)
                    object._sha = "sha";
            }
            return object;
        };

        /**
         * Converts this FileToCommit to JSON.
         * @function toJSON
         * @memberof documentation.FileToCommit
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileToCommit.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileToCommit
         * @function getTypeUrl
         * @memberof documentation.FileToCommit
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileToCommit.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileToCommit";
        };

        return FileToCommit;
    })();

    documentation.CommitStrategy = (function() {

        /**
         * Properties of a CommitStrategy.
         * @memberof documentation
         * @interface ICommitStrategy
         * @property {documentation.CommitStrategy.Mode|null} [mode] CommitStrategy mode
         * @property {string|null} [pr_title] CommitStrategy pr_title
         * @property {string|null} [pr_body] CommitStrategy pr_body
         * @property {Array.<string>|null} [pr_labels] CommitStrategy pr_labels
         * @property {string|null} [base_branch] CommitStrategy base_branch
         * @property {string|null} [head_branch] CommitStrategy head_branch
         */

        /**
         * Constructs a new CommitStrategy.
         * @memberof documentation
         * @classdesc Represents a CommitStrategy.
         * @implements ICommitStrategy
         * @constructor
         * @param {documentation.ICommitStrategy=} [properties] Properties to set
         */
        function CommitStrategy(properties) {
            this.pr_labels = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CommitStrategy mode.
         * @member {documentation.CommitStrategy.Mode} mode
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.mode = 0;

        /**
         * CommitStrategy pr_title.
         * @member {string|null|undefined} pr_title
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.pr_title = null;

        /**
         * CommitStrategy pr_body.
         * @member {string|null|undefined} pr_body
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.pr_body = null;

        /**
         * CommitStrategy pr_labels.
         * @member {Array.<string>} pr_labels
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.pr_labels = $util.emptyArray;

        /**
         * CommitStrategy base_branch.
         * @member {string|null|undefined} base_branch
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.base_branch = null;

        /**
         * CommitStrategy head_branch.
         * @member {string|null|undefined} head_branch
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.head_branch = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_pr_title", {
            get: $util.oneOfGetter($oneOfFields = ["pr_title"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_pr_body", {
            get: $util.oneOfGetter($oneOfFields = ["pr_body"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_base_branch", {
            get: $util.oneOfGetter($oneOfFields = ["base_branch"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_head_branch", {
            get: $util.oneOfGetter($oneOfFields = ["head_branch"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new CommitStrategy instance using the specified properties.
         * @function create
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.ICommitStrategy=} [properties] Properties to set
         * @returns {documentation.CommitStrategy} CommitStrategy instance
         */
        CommitStrategy.create = function create(properties) {
            return new CommitStrategy(properties);
        };

        /**
         * Encodes the specified CommitStrategy message. Does not implicitly {@link documentation.CommitStrategy.verify|verify} messages.
         * @function encode
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.ICommitStrategy} message CommitStrategy message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitStrategy.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mode != null && Object.hasOwnProperty.call(message, "mode"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.mode);
            if (message.pr_title != null && Object.hasOwnProperty.call(message, "pr_title"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.pr_title);
            if (message.pr_body != null && Object.hasOwnProperty.call(message, "pr_body"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.pr_body);
            if (message.pr_labels != null && message.pr_labels.length)
                for (var i = 0; i < message.pr_labels.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.pr_labels[i]);
            if (message.base_branch != null && Object.hasOwnProperty.call(message, "base_branch"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.base_branch);
            if (message.head_branch != null && Object.hasOwnProperty.call(message, "head_branch"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.head_branch);
            return writer;
        };

        /**
         * Encodes the specified CommitStrategy message, length delimited. Does not implicitly {@link documentation.CommitStrategy.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.ICommitStrategy} message CommitStrategy message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitStrategy.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CommitStrategy message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CommitStrategy
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CommitStrategy} CommitStrategy
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitStrategy.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CommitStrategy();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.mode = reader.int32();
                        break;
                    }
                case 2: {
                        message.pr_title = reader.string();
                        break;
                    }
                case 3: {
                        message.pr_body = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.pr_labels && message.pr_labels.length))
                            message.pr_labels = [];
                        message.pr_labels.push(reader.string());
                        break;
                    }
                case 5: {
                        message.base_branch = reader.string();
                        break;
                    }
                case 6: {
                        message.head_branch = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CommitStrategy message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CommitStrategy
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CommitStrategy} CommitStrategy
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitStrategy.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CommitStrategy message.
         * @function verify
         * @memberof documentation.CommitStrategy
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CommitStrategy.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.mode != null && message.hasOwnProperty("mode"))
                switch (message.mode) {
                default:
                    return "mode: enum value expected";
                case 0:
                case 1:
                    break;
                }
            if (message.pr_title != null && message.hasOwnProperty("pr_title")) {
                properties._pr_title = 1;
                if (!$util.isString(message.pr_title))
                    return "pr_title: string expected";
            }
            if (message.pr_body != null && message.hasOwnProperty("pr_body")) {
                properties._pr_body = 1;
                if (!$util.isString(message.pr_body))
                    return "pr_body: string expected";
            }
            if (message.pr_labels != null && message.hasOwnProperty("pr_labels")) {
                if (!Array.isArray(message.pr_labels))
                    return "pr_labels: array expected";
                for (var i = 0; i < message.pr_labels.length; ++i)
                    if (!$util.isString(message.pr_labels[i]))
                        return "pr_labels: string[] expected";
            }
            if (message.base_branch != null && message.hasOwnProperty("base_branch")) {
                properties._base_branch = 1;
                if (!$util.isString(message.base_branch))
                    return "base_branch: string expected";
            }
            if (message.head_branch != null && message.hasOwnProperty("head_branch")) {
                properties._head_branch = 1;
                if (!$util.isString(message.head_branch))
                    return "head_branch: string expected";
            }
            return null;
        };

        /**
         * Creates a CommitStrategy message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CommitStrategy
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CommitStrategy} CommitStrategy
         */
        CommitStrategy.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.CommitStrategy)
                return object;
            var message = new $root.documentation.CommitStrategy();
            switch (object.mode) {
            default:
                if (typeof object.mode === "number") {
                    message.mode = object.mode;
                    break;
                }
                break;
            case "DIRECT_PUSH":
            case 0:
                message.mode = 0;
                break;
            case "CREATE_PR":
            case 1:
                message.mode = 1;
                break;
            }
            if (object.pr_title != null)
                message.pr_title = String(object.pr_title);
            if (object.pr_body != null)
                message.pr_body = String(object.pr_body);
            if (object.pr_labels) {
                if (!Array.isArray(object.pr_labels))
                    throw TypeError(".documentation.CommitStrategy.pr_labels: array expected");
                message.pr_labels = [];
                for (var i = 0; i < object.pr_labels.length; ++i)
                    message.pr_labels[i] = String(object.pr_labels[i]);
            }
            if (object.base_branch != null)
                message.base_branch = String(object.base_branch);
            if (object.head_branch != null)
                message.head_branch = String(object.head_branch);
            return message;
        };

        /**
         * Creates a plain object from a CommitStrategy message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.CommitStrategy} message CommitStrategy
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CommitStrategy.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.pr_labels = [];
            if (options.defaults)
                object.mode = options.enums === String ? "DIRECT_PUSH" : 0;
            if (message.mode != null && message.hasOwnProperty("mode"))
                object.mode = options.enums === String ? $root.documentation.CommitStrategy.Mode[message.mode] === undefined ? message.mode : $root.documentation.CommitStrategy.Mode[message.mode] : message.mode;
            if (message.pr_title != null && message.hasOwnProperty("pr_title")) {
                object.pr_title = message.pr_title;
                if (options.oneofs)
                    object._pr_title = "pr_title";
            }
            if (message.pr_body != null && message.hasOwnProperty("pr_body")) {
                object.pr_body = message.pr_body;
                if (options.oneofs)
                    object._pr_body = "pr_body";
            }
            if (message.pr_labels && message.pr_labels.length) {
                object.pr_labels = [];
                for (var j = 0; j < message.pr_labels.length; ++j)
                    object.pr_labels[j] = message.pr_labels[j];
            }
            if (message.base_branch != null && message.hasOwnProperty("base_branch")) {
                object.base_branch = message.base_branch;
                if (options.oneofs)
                    object._base_branch = "base_branch";
            }
            if (message.head_branch != null && message.hasOwnProperty("head_branch")) {
                object.head_branch = message.head_branch;
                if (options.oneofs)
                    object._head_branch = "head_branch";
            }
            return object;
        };

        /**
         * Converts this CommitStrategy to JSON.
         * @function toJSON
         * @memberof documentation.CommitStrategy
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CommitStrategy.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CommitStrategy
         * @function getTypeUrl
         * @memberof documentation.CommitStrategy
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CommitStrategy.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CommitStrategy";
        };

        /**
         * Mode enum.
         * @name documentation.CommitStrategy.Mode
         * @enum {number}
         * @property {number} DIRECT_PUSH=0 DIRECT_PUSH value
         * @property {number} CREATE_PR=1 CREATE_PR value
         */
        CommitStrategy.Mode = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "DIRECT_PUSH"] = 0;
            values[valuesById[1] = "CREATE_PR"] = 1;
            return values;
        })();

        return CommitStrategy;
    })();

    documentation.DocumentationCommitRequest = (function() {

        /**
         * Properties of a DocumentationCommitRequest.
         * @memberof documentation
         * @interface IDocumentationCommitRequest
         * @property {string|null} [task_id] DocumentationCommitRequest task_id
         * @property {string|null} [correlation_id] DocumentationCommitRequest correlation_id
         * @property {documentation.IInstallation|null} [installation] DocumentationCommitRequest installation
         * @property {documentation.IRepository|null} [repository] DocumentationCommitRequest repository
         * @property {documentation.ICommitStrategy|null} [strategy] DocumentationCommitRequest strategy
         * @property {string|null} [commit_message] DocumentationCommitRequest commit_message
         * @property {string|null} [idempotency_key] DocumentationCommitRequest idempotency_key
         * @property {Array.<documentation.IFileToCommit>|null} [files] DocumentationCommitRequest files
         * @property {Object.<string,string>|null} [labels] DocumentationCommitRequest labels
         */

        /**
         * Constructs a new DocumentationCommitRequest.
         * @memberof documentation
         * @classdesc Represents a DocumentationCommitRequest.
         * @implements IDocumentationCommitRequest
         * @constructor
         * @param {documentation.IDocumentationCommitRequest=} [properties] Properties to set
         */
        function DocumentationCommitRequest(properties) {
            this.files = [];
            this.labels = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DocumentationCommitRequest task_id.
         * @member {string} task_id
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.task_id = "";

        /**
         * DocumentationCommitRequest correlation_id.
         * @member {string} correlation_id
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.correlation_id = "";

        /**
         * DocumentationCommitRequest installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.installation = null;

        /**
         * DocumentationCommitRequest repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.repository = null;

        /**
         * DocumentationCommitRequest strategy.
         * @member {documentation.ICommitStrategy|null|undefined} strategy
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.strategy = null;

        /**
         * DocumentationCommitRequest commit_message.
         * @member {string} commit_message
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.commit_message = "";

        /**
         * DocumentationCommitRequest idempotency_key.
         * @member {string} idempotency_key
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.idempotency_key = "";

        /**
         * DocumentationCommitRequest files.
         * @member {Array.<documentation.IFileToCommit>} files
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.files = $util.emptyArray;

        /**
         * DocumentationCommitRequest labels.
         * @member {Object.<string,string>} labels
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.labels = $util.emptyObject;

        /**
         * Creates a new DocumentationCommitRequest instance using the specified properties.
         * @function create
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.IDocumentationCommitRequest=} [properties] Properties to set
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest instance
         */
        DocumentationCommitRequest.create = function create(properties) {
            return new DocumentationCommitRequest(properties);
        };

        /**
         * Encodes the specified DocumentationCommitRequest message. Does not implicitly {@link documentation.DocumentationCommitRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.IDocumentationCommitRequest} message DocumentationCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationCommitRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.correlation_id != null && Object.hasOwnProperty.call(message, "correlation_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlation_id);
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.strategy != null && Object.hasOwnProperty.call(message, "strategy"))
                $root.documentation.CommitStrategy.encode(message.strategy, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.commit_message != null && Object.hasOwnProperty.call(message, "commit_message"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.commit_message);
            if (message.idempotency_key != null && Object.hasOwnProperty.call(message, "idempotency_key"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.idempotency_key);
            if (message.files != null && message.files.length)
                for (var i = 0; i < message.files.length; ++i)
                    $root.documentation.FileToCommit.encode(message.files[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.labels != null && Object.hasOwnProperty.call(message, "labels"))
                for (var keys = Object.keys(message.labels), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.labels[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DocumentationCommitRequest message, length delimited. Does not implicitly {@link documentation.DocumentationCommitRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.IDocumentationCommitRequest} message DocumentationCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationCommitRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DocumentationCommitRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationCommitRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.DocumentationCommitRequest(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.correlation_id = reader.string();
                        break;
                    }
                case 3: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        message.strategy = $root.documentation.CommitStrategy.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.commit_message = reader.string();
                        break;
                    }
                case 7: {
                        message.idempotency_key = reader.string();
                        break;
                    }
                case 8: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.documentation.FileToCommit.decode(reader, reader.uint32()));
                        break;
                    }
                case 9: {
                        if (message.labels === $util.emptyObject)
                            message.labels = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.labels[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DocumentationCommitRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationCommitRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DocumentationCommitRequest message.
         * @function verify
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DocumentationCommitRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                if (!$util.isString(message.correlation_id))
                    return "correlation_id: string expected";
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.strategy != null && message.hasOwnProperty("strategy")) {
                var error = $root.documentation.CommitStrategy.verify(message.strategy);
                if (error)
                    return "strategy." + error;
            }
            if (message.commit_message != null && message.hasOwnProperty("commit_message"))
                if (!$util.isString(message.commit_message))
                    return "commit_message: string expected";
            if (message.idempotency_key != null && message.hasOwnProperty("idempotency_key"))
                if (!$util.isString(message.idempotency_key))
                    return "idempotency_key: string expected";
            if (message.files != null && message.hasOwnProperty("files")) {
                if (!Array.isArray(message.files))
                    return "files: array expected";
                for (var i = 0; i < message.files.length; ++i) {
                    var error = $root.documentation.FileToCommit.verify(message.files[i]);
                    if (error)
                        return "files." + error;
                }
            }
            if (message.labels != null && message.hasOwnProperty("labels")) {
                if (!$util.isObject(message.labels))
                    return "labels: object expected";
                var key = Object.keys(message.labels);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.labels[key[i]]))
                        return "labels: string{k:string} expected";
            }
            return null;
        };

        /**
         * Creates a DocumentationCommitRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest
         */
        DocumentationCommitRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.DocumentationCommitRequest)
                return object;
            var message = new $root.documentation.DocumentationCommitRequest();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.correlation_id != null)
                message.correlation_id = String(object.correlation_id);
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.strategy != null) {
                if (typeof object.strategy !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.strategy: object expected");
                message.strategy = $root.documentation.CommitStrategy.fromObject(object.strategy);
            }
            if (object.commit_message != null)
                message.commit_message = String(object.commit_message);
            if (object.idempotency_key != null)
                message.idempotency_key = String(object.idempotency_key);
            if (object.files) {
                if (!Array.isArray(object.files))
                    throw TypeError(".documentation.DocumentationCommitRequest.files: array expected");
                message.files = [];
                for (var i = 0; i < object.files.length; ++i) {
                    if (typeof object.files[i] !== "object")
                        throw TypeError(".documentation.DocumentationCommitRequest.files: object expected");
                    message.files[i] = $root.documentation.FileToCommit.fromObject(object.files[i]);
                }
            }
            if (object.labels) {
                if (typeof object.labels !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.labels: object expected");
                message.labels = {};
                for (var keys = Object.keys(object.labels), i = 0; i < keys.length; ++i)
                    message.labels[keys[i]] = String(object.labels[keys[i]]);
            }
            return message;
        };

        /**
         * Creates a plain object from a DocumentationCommitRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.DocumentationCommitRequest} message DocumentationCommitRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DocumentationCommitRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.files = [];
            if (options.objects || options.defaults)
                object.labels = {};
            if (options.defaults) {
                object.task_id = "";
                object.correlation_id = "";
                object.installation = null;
                object.repository = null;
                object.strategy = null;
                object.commit_message = "";
                object.idempotency_key = "";
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                object.correlation_id = message.correlation_id;
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.strategy != null && message.hasOwnProperty("strategy"))
                object.strategy = $root.documentation.CommitStrategy.toObject(message.strategy, options);
            if (message.commit_message != null && message.hasOwnProperty("commit_message"))
                object.commit_message = message.commit_message;
            if (message.idempotency_key != null && message.hasOwnProperty("idempotency_key"))
                object.idempotency_key = message.idempotency_key;
            if (message.files && message.files.length) {
                object.files = [];
                for (var j = 0; j < message.files.length; ++j)
                    object.files[j] = $root.documentation.FileToCommit.toObject(message.files[j], options);
            }
            var keys2;
            if (message.labels && (keys2 = Object.keys(message.labels)).length) {
                object.labels = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.labels[keys2[j]] = message.labels[keys2[j]];
            }
            return object;
        };

        /**
         * Converts this DocumentationCommitRequest to JSON.
         * @function toJSON
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DocumentationCommitRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for DocumentationCommitRequest
         * @function getTypeUrl
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DocumentationCommitRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.DocumentationCommitRequest";
        };

        return DocumentationCommitRequest;
    })();

    documentation.CodeCommitRequest = (function() {

        /**
         * Properties of a CodeCommitRequest.
         * @memberof documentation
         * @interface ICodeCommitRequest
         * @property {string|null} [task_id] CodeCommitRequest task_id
         * @property {string|null} [correlation_id] CodeCommitRequest correlation_id
         * @property {documentation.IInstallation|null} [installation] CodeCommitRequest installation
         * @property {documentation.IRepository|null} [repository] CodeCommitRequest repository
         * @property {documentation.ICommitStrategy|null} [strategy] CodeCommitRequest strategy
         * @property {string|null} [commit_message] CodeCommitRequest commit_message
         * @property {string|null} [idempotency_key] CodeCommitRequest idempotency_key
         * @property {Array.<documentation.IFileToCommit>|null} [files] CodeCommitRequest files
         * @property {Object.<string,string>|null} [labels] CodeCommitRequest labels
         * @property {Array.<string>|null} [modified_node_uris] CodeCommitRequest modified_node_uris
         */

        /**
         * Constructs a new CodeCommitRequest.
         * @memberof documentation
         * @classdesc Represents a CodeCommitRequest.
         * @implements ICodeCommitRequest
         * @constructor
         * @param {documentation.ICodeCommitRequest=} [properties] Properties to set
         */
        function CodeCommitRequest(properties) {
            this.files = [];
            this.labels = {};
            this.modified_node_uris = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CodeCommitRequest task_id.
         * @member {string} task_id
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.task_id = "";

        /**
         * CodeCommitRequest correlation_id.
         * @member {string} correlation_id
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.correlation_id = "";

        /**
         * CodeCommitRequest installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.installation = null;

        /**
         * CodeCommitRequest repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.repository = null;

        /**
         * CodeCommitRequest strategy.
         * @member {documentation.ICommitStrategy|null|undefined} strategy
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.strategy = null;

        /**
         * CodeCommitRequest commit_message.
         * @member {string} commit_message
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.commit_message = "";

        /**
         * CodeCommitRequest idempotency_key.
         * @member {string} idempotency_key
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.idempotency_key = "";

        /**
         * CodeCommitRequest files.
         * @member {Array.<documentation.IFileToCommit>} files
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.files = $util.emptyArray;

        /**
         * CodeCommitRequest labels.
         * @member {Object.<string,string>} labels
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.labels = $util.emptyObject;

        /**
         * CodeCommitRequest modified_node_uris.
         * @member {Array.<string>} modified_node_uris
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.modified_node_uris = $util.emptyArray;

        /**
         * Creates a new CodeCommitRequest instance using the specified properties.
         * @function create
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.ICodeCommitRequest=} [properties] Properties to set
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest instance
         */
        CodeCommitRequest.create = function create(properties) {
            return new CodeCommitRequest(properties);
        };

        /**
         * Encodes the specified CodeCommitRequest message. Does not implicitly {@link documentation.CodeCommitRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.ICodeCommitRequest} message CodeCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeCommitRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.task_id != null && Object.hasOwnProperty.call(message, "task_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.task_id);
            if (message.correlation_id != null && Object.hasOwnProperty.call(message, "correlation_id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlation_id);
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.strategy != null && Object.hasOwnProperty.call(message, "strategy"))
                $root.documentation.CommitStrategy.encode(message.strategy, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.commit_message != null && Object.hasOwnProperty.call(message, "commit_message"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.commit_message);
            if (message.idempotency_key != null && Object.hasOwnProperty.call(message, "idempotency_key"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.idempotency_key);
            if (message.files != null && message.files.length)
                for (var i = 0; i < message.files.length; ++i)
                    $root.documentation.FileToCommit.encode(message.files[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.labels != null && Object.hasOwnProperty.call(message, "labels"))
                for (var keys = Object.keys(message.labels), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.labels[keys[i]]).ldelim();
            if (message.modified_node_uris != null && message.modified_node_uris.length)
                for (var i = 0; i < message.modified_node_uris.length; ++i)
                    writer.uint32(/* id 10, wireType 2 =*/82).string(message.modified_node_uris[i]);
            return writer;
        };

        /**
         * Encodes the specified CodeCommitRequest message, length delimited. Does not implicitly {@link documentation.CodeCommitRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.ICodeCommitRequest} message CodeCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeCommitRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CodeCommitRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeCommitRequest.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CodeCommitRequest(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.task_id = reader.string();
                        break;
                    }
                case 2: {
                        message.correlation_id = reader.string();
                        break;
                    }
                case 3: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        message.strategy = $root.documentation.CommitStrategy.decode(reader, reader.uint32());
                        break;
                    }
                case 6: {
                        message.commit_message = reader.string();
                        break;
                    }
                case 7: {
                        message.idempotency_key = reader.string();
                        break;
                    }
                case 8: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.documentation.FileToCommit.decode(reader, reader.uint32()));
                        break;
                    }
                case 9: {
                        if (message.labels === $util.emptyObject)
                            message.labels = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.labels[key] = value;
                        break;
                    }
                case 10: {
                        if (!(message.modified_node_uris && message.modified_node_uris.length))
                            message.modified_node_uris = [];
                        message.modified_node_uris.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CodeCommitRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeCommitRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CodeCommitRequest message.
         * @function verify
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CodeCommitRequest.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                if (!$util.isString(message.task_id))
                    return "task_id: string expected";
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                if (!$util.isString(message.correlation_id))
                    return "correlation_id: string expected";
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository);
                if (error)
                    return "repository." + error;
            }
            if (message.strategy != null && message.hasOwnProperty("strategy")) {
                var error = $root.documentation.CommitStrategy.verify(message.strategy);
                if (error)
                    return "strategy." + error;
            }
            if (message.commit_message != null && message.hasOwnProperty("commit_message"))
                if (!$util.isString(message.commit_message))
                    return "commit_message: string expected";
            if (message.idempotency_key != null && message.hasOwnProperty("idempotency_key"))
                if (!$util.isString(message.idempotency_key))
                    return "idempotency_key: string expected";
            if (message.files != null && message.hasOwnProperty("files")) {
                if (!Array.isArray(message.files))
                    return "files: array expected";
                for (var i = 0; i < message.files.length; ++i) {
                    var error = $root.documentation.FileToCommit.verify(message.files[i]);
                    if (error)
                        return "files." + error;
                }
            }
            if (message.labels != null && message.hasOwnProperty("labels")) {
                if (!$util.isObject(message.labels))
                    return "labels: object expected";
                var key = Object.keys(message.labels);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.labels[key[i]]))
                        return "labels: string{k:string} expected";
            }
            if (message.modified_node_uris != null && message.hasOwnProperty("modified_node_uris")) {
                if (!Array.isArray(message.modified_node_uris))
                    return "modified_node_uris: array expected";
                for (var i = 0; i < message.modified_node_uris.length; ++i)
                    if (!$util.isString(message.modified_node_uris[i]))
                        return "modified_node_uris: string[] expected";
            }
            return null;
        };

        /**
         * Creates a CodeCommitRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest
         */
        CodeCommitRequest.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.CodeCommitRequest)
                return object;
            var message = new $root.documentation.CodeCommitRequest();
            if (object.task_id != null)
                message.task_id = String(object.task_id);
            if (object.correlation_id != null)
                message.correlation_id = String(object.correlation_id);
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository);
            }
            if (object.strategy != null) {
                if (typeof object.strategy !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.strategy: object expected");
                message.strategy = $root.documentation.CommitStrategy.fromObject(object.strategy);
            }
            if (object.commit_message != null)
                message.commit_message = String(object.commit_message);
            if (object.idempotency_key != null)
                message.idempotency_key = String(object.idempotency_key);
            if (object.files) {
                if (!Array.isArray(object.files))
                    throw TypeError(".documentation.CodeCommitRequest.files: array expected");
                message.files = [];
                for (var i = 0; i < object.files.length; ++i) {
                    if (typeof object.files[i] !== "object")
                        throw TypeError(".documentation.CodeCommitRequest.files: object expected");
                    message.files[i] = $root.documentation.FileToCommit.fromObject(object.files[i]);
                }
            }
            if (object.labels) {
                if (typeof object.labels !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.labels: object expected");
                message.labels = {};
                for (var keys = Object.keys(object.labels), i = 0; i < keys.length; ++i)
                    message.labels[keys[i]] = String(object.labels[keys[i]]);
            }
            if (object.modified_node_uris) {
                if (!Array.isArray(object.modified_node_uris))
                    throw TypeError(".documentation.CodeCommitRequest.modified_node_uris: array expected");
                message.modified_node_uris = [];
                for (var i = 0; i < object.modified_node_uris.length; ++i)
                    message.modified_node_uris[i] = String(object.modified_node_uris[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a CodeCommitRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.CodeCommitRequest} message CodeCommitRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CodeCommitRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.files = [];
                object.modified_node_uris = [];
            }
            if (options.objects || options.defaults)
                object.labels = {};
            if (options.defaults) {
                object.task_id = "";
                object.correlation_id = "";
                object.installation = null;
                object.repository = null;
                object.strategy = null;
                object.commit_message = "";
                object.idempotency_key = "";
            }
            if (message.task_id != null && message.hasOwnProperty("task_id"))
                object.task_id = message.task_id;
            if (message.correlation_id != null && message.hasOwnProperty("correlation_id"))
                object.correlation_id = message.correlation_id;
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.strategy != null && message.hasOwnProperty("strategy"))
                object.strategy = $root.documentation.CommitStrategy.toObject(message.strategy, options);
            if (message.commit_message != null && message.hasOwnProperty("commit_message"))
                object.commit_message = message.commit_message;
            if (message.idempotency_key != null && message.hasOwnProperty("idempotency_key"))
                object.idempotency_key = message.idempotency_key;
            if (message.files && message.files.length) {
                object.files = [];
                for (var j = 0; j < message.files.length; ++j)
                    object.files[j] = $root.documentation.FileToCommit.toObject(message.files[j], options);
            }
            var keys2;
            if (message.labels && (keys2 = Object.keys(message.labels)).length) {
                object.labels = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.labels[keys2[j]] = message.labels[keys2[j]];
            }
            if (message.modified_node_uris && message.modified_node_uris.length) {
                object.modified_node_uris = [];
                for (var j = 0; j < message.modified_node_uris.length; ++j)
                    object.modified_node_uris[j] = message.modified_node_uris[j];
            }
            return object;
        };

        /**
         * Converts this CodeCommitRequest to JSON.
         * @function toJSON
         * @memberof documentation.CodeCommitRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CodeCommitRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CodeCommitRequest
         * @function getTypeUrl
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CodeCommitRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CodeCommitRequest";
        };

        return CodeCommitRequest;
    })();

    documentation.CommitWrapper = (function() {

        /**
         * Properties of a CommitWrapper.
         * @memberof documentation
         * @interface ICommitWrapper
         * @property {documentation.IDocumentationCommitRequest|null} [documentation_commit] CommitWrapper documentation_commit
         * @property {documentation.ICodeCommitRequest|null} [code_commit] CommitWrapper code_commit
         * @property {number|null} [retry_count] CommitWrapper retry_count
         * @property {google.protobuf.ITimestamp|null} [first_attempt_at] CommitWrapper first_attempt_at
         * @property {string|null} [dead_letter_reason] CommitWrapper dead_letter_reason
         */

        /**
         * Constructs a new CommitWrapper.
         * @memberof documentation
         * @classdesc Represents a CommitWrapper.
         * @implements ICommitWrapper
         * @constructor
         * @param {documentation.ICommitWrapper=} [properties] Properties to set
         */
        function CommitWrapper(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CommitWrapper documentation_commit.
         * @member {documentation.IDocumentationCommitRequest|null|undefined} documentation_commit
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.documentation_commit = null;

        /**
         * CommitWrapper code_commit.
         * @member {documentation.ICodeCommitRequest|null|undefined} code_commit
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.code_commit = null;

        /**
         * CommitWrapper retry_count.
         * @member {number} retry_count
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.retry_count = 0;

        /**
         * CommitWrapper first_attempt_at.
         * @member {google.protobuf.ITimestamp|null|undefined} first_attempt_at
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.first_attempt_at = null;

        /**
         * CommitWrapper dead_letter_reason.
         * @member {string} dead_letter_reason
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.dead_letter_reason = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        /**
         * CommitWrapper commit.
         * @member {"documentation_commit"|"code_commit"|undefined} commit
         * @memberof documentation.CommitWrapper
         * @instance
         */
        Object.defineProperty(CommitWrapper.prototype, "commit", {
            get: $util.oneOfGetter($oneOfFields = ["documentation_commit", "code_commit"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new CommitWrapper instance using the specified properties.
         * @function create
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.ICommitWrapper=} [properties] Properties to set
         * @returns {documentation.CommitWrapper} CommitWrapper instance
         */
        CommitWrapper.create = function create(properties) {
            return new CommitWrapper(properties);
        };

        /**
         * Encodes the specified CommitWrapper message. Does not implicitly {@link documentation.CommitWrapper.verify|verify} messages.
         * @function encode
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.ICommitWrapper} message CommitWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitWrapper.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.documentation_commit != null && Object.hasOwnProperty.call(message, "documentation_commit"))
                $root.documentation.DocumentationCommitRequest.encode(message.documentation_commit, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.code_commit != null && Object.hasOwnProperty.call(message, "code_commit"))
                $root.documentation.CodeCommitRequest.encode(message.code_commit, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.retry_count != null && Object.hasOwnProperty.call(message, "retry_count"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.retry_count);
            if (message.first_attempt_at != null && Object.hasOwnProperty.call(message, "first_attempt_at"))
                $root.google.protobuf.Timestamp.encode(message.first_attempt_at, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.dead_letter_reason != null && Object.hasOwnProperty.call(message, "dead_letter_reason"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.dead_letter_reason);
            return writer;
        };

        /**
         * Encodes the specified CommitWrapper message, length delimited. Does not implicitly {@link documentation.CommitWrapper.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.ICommitWrapper} message CommitWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitWrapper.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CommitWrapper message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CommitWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CommitWrapper} CommitWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitWrapper.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CommitWrapper();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.documentation_commit = $root.documentation.DocumentationCommitRequest.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.code_commit = $root.documentation.CodeCommitRequest.decode(reader, reader.uint32());
                        break;
                    }
                case 3: {
                        message.retry_count = reader.int32();
                        break;
                    }
                case 4: {
                        message.first_attempt_at = $root.google.protobuf.Timestamp.decode(reader, reader.uint32());
                        break;
                    }
                case 5: {
                        message.dead_letter_reason = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CommitWrapper message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CommitWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CommitWrapper} CommitWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitWrapper.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CommitWrapper message.
         * @function verify
         * @memberof documentation.CommitWrapper
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CommitWrapper.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            var properties = {};
            if (message.documentation_commit != null && message.hasOwnProperty("documentation_commit")) {
                properties.commit = 1;
                {
                    var error = $root.documentation.DocumentationCommitRequest.verify(message.documentation_commit);
                    if (error)
                        return "documentation_commit." + error;
                }
            }
            if (message.code_commit != null && message.hasOwnProperty("code_commit")) {
                if (properties.commit === 1)
                    return "commit: multiple values";
                properties.commit = 1;
                {
                    var error = $root.documentation.CodeCommitRequest.verify(message.code_commit);
                    if (error)
                        return "code_commit." + error;
                }
            }
            if (message.retry_count != null && message.hasOwnProperty("retry_count"))
                if (!$util.isInteger(message.retry_count))
                    return "retry_count: integer expected";
            if (message.first_attempt_at != null && message.hasOwnProperty("first_attempt_at")) {
                var error = $root.google.protobuf.Timestamp.verify(message.first_attempt_at);
                if (error)
                    return "first_attempt_at." + error;
            }
            if (message.dead_letter_reason != null && message.hasOwnProperty("dead_letter_reason"))
                if (!$util.isString(message.dead_letter_reason))
                    return "dead_letter_reason: string expected";
            return null;
        };

        /**
         * Creates a CommitWrapper message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CommitWrapper
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CommitWrapper} CommitWrapper
         */
        CommitWrapper.fromObject = function fromObject(object) {
            if (object instanceof $root.documentation.CommitWrapper)
                return object;
            var message = new $root.documentation.CommitWrapper();
            if (object.documentation_commit != null) {
                if (typeof object.documentation_commit !== "object")
                    throw TypeError(".documentation.CommitWrapper.documentation_commit: object expected");
                message.documentation_commit = $root.documentation.DocumentationCommitRequest.fromObject(object.documentation_commit);
            }
            if (object.code_commit != null) {
                if (typeof object.code_commit !== "object")
                    throw TypeError(".documentation.CommitWrapper.code_commit: object expected");
                message.code_commit = $root.documentation.CodeCommitRequest.fromObject(object.code_commit);
            }
            if (object.retry_count != null)
                message.retry_count = object.retry_count | 0;
            if (object.first_attempt_at != null) {
                if (typeof object.first_attempt_at !== "object")
                    throw TypeError(".documentation.CommitWrapper.first_attempt_at: object expected");
                message.first_attempt_at = $root.google.protobuf.Timestamp.fromObject(object.first_attempt_at);
            }
            if (object.dead_letter_reason != null)
                message.dead_letter_reason = String(object.dead_letter_reason);
            return message;
        };

        /**
         * Creates a plain object from a CommitWrapper message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.CommitWrapper} message CommitWrapper
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CommitWrapper.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.retry_count = 0;
                object.first_attempt_at = null;
                object.dead_letter_reason = "";
            }
            if (message.documentation_commit != null && message.hasOwnProperty("documentation_commit")) {
                object.documentation_commit = $root.documentation.DocumentationCommitRequest.toObject(message.documentation_commit, options);
                if (options.oneofs)
                    object.commit = "documentation_commit";
            }
            if (message.code_commit != null && message.hasOwnProperty("code_commit")) {
                object.code_commit = $root.documentation.CodeCommitRequest.toObject(message.code_commit, options);
                if (options.oneofs)
                    object.commit = "code_commit";
            }
            if (message.retry_count != null && message.hasOwnProperty("retry_count"))
                object.retry_count = message.retry_count;
            if (message.first_attempt_at != null && message.hasOwnProperty("first_attempt_at"))
                object.first_attempt_at = $root.google.protobuf.Timestamp.toObject(message.first_attempt_at, options);
            if (message.dead_letter_reason != null && message.hasOwnProperty("dead_letter_reason"))
                object.dead_letter_reason = message.dead_letter_reason;
            return object;
        };

        /**
         * Converts this CommitWrapper to JSON.
         * @function toJSON
         * @memberof documentation.CommitWrapper
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CommitWrapper.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CommitWrapper
         * @function getTypeUrl
         * @memberof documentation.CommitWrapper
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CommitWrapper.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CommitWrapper";
        };

        return CommitWrapper;
    })();

    return documentation;
})();

$root.google = (function() {

    /**
     * Namespace google.
     * @exports google
     * @namespace
     */
    var google = {};

    google.protobuf = (function() {

        /**
         * Namespace protobuf.
         * @memberof google
         * @namespace
         */
        var protobuf = {};

        protobuf.Timestamp = (function() {

            /**
             * Properties of a Timestamp.
             * @memberof google.protobuf
             * @interface ITimestamp
             * @property {number|Long|null} [seconds] Timestamp seconds
             * @property {number|null} [nanos] Timestamp nanos
             */

            /**
             * Constructs a new Timestamp.
             * @memberof google.protobuf
             * @classdesc Represents a Timestamp.
             * @implements ITimestamp
             * @constructor
             * @param {google.protobuf.ITimestamp=} [properties] Properties to set
             */
            function Timestamp(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Timestamp seconds.
             * @member {number|Long} seconds
             * @memberof google.protobuf.Timestamp
             * @instance
             */
            Timestamp.prototype.seconds = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            /**
             * Timestamp nanos.
             * @member {number} nanos
             * @memberof google.protobuf.Timestamp
             * @instance
             */
            Timestamp.prototype.nanos = 0;

            /**
             * Creates a new Timestamp instance using the specified properties.
             * @function create
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.ITimestamp=} [properties] Properties to set
             * @returns {google.protobuf.Timestamp} Timestamp instance
             */
            Timestamp.create = function create(properties) {
                return new Timestamp(properties);
            };

            /**
             * Encodes the specified Timestamp message. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @function encode
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.ITimestamp} message Timestamp message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Timestamp.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.seconds != null && Object.hasOwnProperty.call(message, "seconds"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int64(message.seconds);
                if (message.nanos != null && Object.hasOwnProperty.call(message, "nanos"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.nanos);
                return writer;
            };

            /**
             * Encodes the specified Timestamp message, length delimited. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @function encodeDelimited
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.ITimestamp} message Timestamp message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Timestamp.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Timestamp message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.Timestamp} Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Timestamp.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.google.protobuf.Timestamp();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.seconds = reader.int64();
                            break;
                        }
                    case 2: {
                            message.nanos = reader.int32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a Timestamp message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.Timestamp} Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Timestamp.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Timestamp message.
             * @function verify
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Timestamp.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.seconds != null && message.hasOwnProperty("seconds"))
                    if (!$util.isInteger(message.seconds) && !(message.seconds && $util.isInteger(message.seconds.low) && $util.isInteger(message.seconds.high)))
                        return "seconds: integer|Long expected";
                if (message.nanos != null && message.hasOwnProperty("nanos"))
                    if (!$util.isInteger(message.nanos))
                        return "nanos: integer expected";
                return null;
            };

            /**
             * Creates a Timestamp message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.Timestamp} Timestamp
             */
            Timestamp.fromObject = function fromObject(object) {
                if (object instanceof $root.google.protobuf.Timestamp)
                    return object;
                var message = new $root.google.protobuf.Timestamp();
                if (object.seconds != null)
                    if ($util.Long)
                        (message.seconds = $util.Long.fromValue(object.seconds)).unsigned = false;
                    else if (typeof object.seconds === "string")
                        message.seconds = parseInt(object.seconds, 10);
                    else if (typeof object.seconds === "number")
                        message.seconds = object.seconds;
                    else if (typeof object.seconds === "object")
                        message.seconds = new $util.LongBits(object.seconds.low >>> 0, object.seconds.high >>> 0).toNumber();
                if (object.nanos != null)
                    message.nanos = object.nanos | 0;
                return message;
            };

            /**
             * Creates a plain object from a Timestamp message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.Timestamp} message Timestamp
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Timestamp.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    if ($util.Long) {
                        var long = new $util.Long(0, 0, false);
                        object.seconds = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                    } else
                        object.seconds = options.longs === String ? "0" : 0;
                    object.nanos = 0;
                }
                if (message.seconds != null && message.hasOwnProperty("seconds"))
                    if (typeof message.seconds === "number")
                        object.seconds = options.longs === String ? String(message.seconds) : message.seconds;
                    else
                        object.seconds = options.longs === String ? $util.Long.prototype.toString.call(message.seconds) : options.longs === Number ? new $util.LongBits(message.seconds.low >>> 0, message.seconds.high >>> 0).toNumber() : message.seconds;
                if (message.nanos != null && message.hasOwnProperty("nanos"))
                    object.nanos = message.nanos;
                return object;
            };

            /**
             * Converts this Timestamp to JSON.
             * @function toJSON
             * @memberof google.protobuf.Timestamp
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Timestamp.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Timestamp
             * @function getTypeUrl
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Timestamp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/google.protobuf.Timestamp";
            };

            return Timestamp;
        })();

        return protobuf;
    })();

    return google;
})();

module.exports = $root;
