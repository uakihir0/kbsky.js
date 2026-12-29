type Nullable<T> = T | null | undefined
declare function KtSingleton<T>(): T & (abstract new() => any);
export declare interface KtList<out E> /* extends Collection<E> */ {
    asJsReadonlyArrayView(): ReadonlyArray<E>;
    readonly __doNotUseOrImplementIt: {
        readonly "kotlin.collections.KtList": unique symbol;
    };
}
export declare namespace KtList {
    function fromJsArray<E>(array: ReadonlyArray<E>): KtList<E>;
}
export declare interface KtMap<K, out V> {
    asJsReadonlyMapView(): ReadonlyMap<K, V>;
    readonly __doNotUseOrImplementIt: {
        readonly "kotlin.collections.KtMap": unique symbol;
    };
}
export declare namespace KtMap {
    function fromJsMap<K, V>(map: ReadonlyMap<K, V>): KtMap<K, V>;
}
export declare interface KtMutableMap<K, V> extends KtMap<K, V> {
    asJsMapView(): Map<K, V>;
    readonly __doNotUseOrImplementIt: {
        readonly "kotlin.collections.KtMutableMap": unique symbol;
    } & KtMap<any, any>["__doNotUseOrImplementIt"];
}
export declare namespace KtMutableMap {
    function fromJsMap<K, V>(map: ReadonlyMap<K, V>): KtMutableMap<K, V>;
}
export declare interface KtMutableList<E> extends KtList<E>/*, MutableCollection<E> */ {
    asJsArrayView(): Array<E>;
    readonly __doNotUseOrImplementIt: {
        readonly "kotlin.collections.KtMutableList": unique symbol;
    } & KtList<any>["__doNotUseOrImplementIt"];
}
export declare namespace KtMutableList {
    function fromJsArray<E>(array: ReadonlyArray<E>): KtMutableList<E>;
}
export declare interface ATProtocolStream {
    sync(): SyncResource;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.stream.ATProtocolStream": unique symbol;
    };
}
export declare class ATProtocolStreamConfig extends ATProtocolConfig.$metadata$.constructor {
    constructor(firehoseUri?: string);
    copy(firehoseUri?: string): ATProtocolStreamConfig;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get firehoseUri(): string;
    set firehoseUri(value: string);
}
export declare namespace ATProtocolStreamConfig {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ATProtocolStreamConfig;
    }
}
export declare abstract class ATProtocolStreamFactory {
    static readonly getInstance: () => typeof ATProtocolStreamFactory.$metadata$.type;
    private constructor();
}
export declare namespace ATProtocolStreamFactory {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        abstract class type extends KtSingleton<constructor>() {
            private constructor();
        }
        abstract class constructor {
            instanceFromUri(pdsUri: string, firehoseUri: string): ATProtocolStream;
            instanceFromConfig(config?: ATProtocolStreamConfig): ATProtocolStream;
            private constructor();
        }
    }
}
export declare class SyncStreamClient {
    constructor(atproto: ATProtocol, uri: string, filter?: KtList<string>);
    eventCallback(callback: any/* SyncEventCallback */): SyncStreamClient;
    openedCallback(callback: any/* OpenedCallback */): SyncStreamClient;
    closedCallback(callback: any/* ClosedCallback */): SyncStreamClient;
    errorCallback(callback: any/* ErrorCallback */): SyncStreamClient;
    open(): Promise<void>;
    close(): void;
    get atproto(): ATProtocol;
    get uri(): string;
    get filter(): KtList<string>;
    get client(): any/* WebsocketRequest */;
    set client(value: any/* WebsocketRequest */);
    get isOpen(): boolean;
    set isOpen(value: boolean);
}
export declare namespace SyncStreamClient {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => SyncStreamClient;
    }
}
export declare class SyncSubscribeReposRequest implements MapRequest {
    constructor(cursor?: Nullable<string>, filter?: KtList<string>);
    toMap(): KtMap<string, any>;
    copy(cursor?: Nullable<string>, filter?: KtList<string>): SyncSubscribeReposRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get filter(): KtList<string>;
    set filter(value: KtList<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace SyncSubscribeReposRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => SyncSubscribeReposRequest;
    }
}
export declare interface SyncResource {
    subscribeRepos(request: SyncSubscribeReposRequest): SyncStreamClient;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.stream.api.com.atproto.SyncResource": unique symbol;
    };
}
export declare class NotificationGetUnreadCountRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider);
    copy(auth?: AuthProvider): NotificationGetUnreadCountRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
}
export declare namespace NotificationGetUnreadCountRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => NotificationGetUnreadCountRequest;
    }
}
export declare class NotificationGetUnreadCountResponse {
    constructor(count?: number);
    copy(count?: number): NotificationGetUnreadCountResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get count(): number;
    set count(value: number);
}
export declare namespace NotificationGetUnreadCountResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => NotificationGetUnreadCountResponse;
    }
}
export declare class NotificationListNotificationsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>, reasons?: Nullable<KtList<string>>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>, reasons?: Nullable<KtList<string>>): NotificationListNotificationsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get reasons(): Nullable<KtList<string>>;
    set reasons(value: Nullable<KtList<string>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace NotificationListNotificationsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => NotificationListNotificationsRequest;
    }
}
export declare class NotificationListNotificationsResponse {
    constructor(cursor?: Nullable<string>, notifications?: KtList<NotificationListNotificationsNotification>);
    copy(cursor?: Nullable<string>, notifications?: KtList<NotificationListNotificationsNotification>): NotificationListNotificationsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get notifications(): KtList<NotificationListNotificationsNotification>;
    set notifications(value: KtList<NotificationListNotificationsNotification>);
}
export declare namespace NotificationListNotificationsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => NotificationListNotificationsResponse;
    }
}
export declare class NotificationUpdateSeenRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, seenAt?: Nullable<string>);
    toMap(): KtMap<string, any>;
    get seenAt(): Nullable<string>;
    set seenAt(value: Nullable<string>);
    copy(auth?: AuthProvider, seenAt?: Nullable<string>): NotificationUpdateSeenRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace NotificationUpdateSeenRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => NotificationUpdateSeenRequest;
    }
}
export declare class ConvoAcceptConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoAcceptConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoAcceptConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoAcceptConvoRequest;
    }
}
export declare class ConvoAcceptConvoResponse {
    constructor(rev?: Nullable<string>);
    copy(rev?: Nullable<string>): ConvoAcceptConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get rev(): Nullable<string>;
    set rev(value: Nullable<string>);
}
export declare namespace ConvoAcceptConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoAcceptConvoResponse;
    }
}
export declare class ConvoAddReactionRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId: string, messageId: string, value: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, messageId?: string, value?: string): ConvoAddReactionRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    get messageId(): string;
    get value(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoAddReactionRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoAddReactionRequest;
    }
}
export declare class ConvoAddReactionResponse {
    constructor(message: ConvoDefsMessageView);
    copy(message?: ConvoDefsMessageView): ConvoAddReactionResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get message(): ConvoDefsMessageView;
}
export declare namespace ConvoAddReactionResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoAddReactionResponse;
    }
}
export declare class ConvoDeleteMessageForSelfRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, messageId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, messageId?: string): ConvoDeleteMessageForSelfRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get messageId(): string;
    set messageId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoDeleteMessageForSelfRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDeleteMessageForSelfRequest;
    }
}
export declare class ConvoGetConvoAvailabilityRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, members?: KtList<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, members?: KtList<string>): ConvoGetConvoAvailabilityRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get members(): KtList<string>;
    set members(value: KtList<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetConvoAvailabilityRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoAvailabilityRequest;
    }
}
export declare class ConvoGetConvoAvailabilityResponse {
    constructor(canChat: boolean, convo?: Nullable<ConvoDefsConvoView>);
    copy(canChat?: boolean, convo?: Nullable<ConvoDefsConvoView>): ConvoGetConvoAvailabilityResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get canChat(): boolean;
    set canChat(value: boolean);
    get convo(): Nullable<ConvoDefsConvoView>;
    set convo(value: Nullable<ConvoDefsConvoView>);
}
export declare namespace ConvoGetConvoAvailabilityResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoAvailabilityResponse;
    }
}
export declare class ConvoGetConvoForMembersRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, members?: KtList<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, members?: KtList<string>): ConvoGetConvoForMembersRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get members(): KtList<string>;
    set members(value: KtList<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetConvoForMembersRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoForMembersRequest;
    }
}
export declare class ConvoGetConvoForMembersResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoGetConvoForMembersResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoGetConvoForMembersResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoForMembersResponse;
    }
}
export declare class ConvoGetConvoMembersRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, limit?: Nullable<number>, cursor?: Nullable<string>): ConvoGetConvoMembersRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetConvoMembersRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoMembersRequest;
    }
}
export declare class ConvoGetConvoMembersResponse {
    constructor(cursor: Nullable<string> | undefined, members: KtList<ChatActorDefsProfileViewBasic>);
    copy(cursor?: Nullable<string>, members?: KtList<ChatActorDefsProfileViewBasic>): ConvoGetConvoMembersResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get members(): KtList<ChatActorDefsProfileViewBasic>;
    set members(value: KtList<ChatActorDefsProfileViewBasic>);
}
export declare namespace ConvoGetConvoMembersResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoMembersResponse;
    }
}
export declare class ConvoGetConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoGetConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoRequest;
    }
}
export declare class ConvoGetConvoResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoGetConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoGetConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetConvoResponse;
    }
}
export declare class ConvoGetListConvosRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>): ConvoGetListConvosRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetListConvosRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetListConvosRequest;
    }
}
export declare class ConvoGetListConvosResponse {
    constructor(cursor: Nullable<string> | undefined, convos: KtList<ConvoDefsConvoView>);
    copy(cursor?: Nullable<string>, convos?: KtList<ConvoDefsConvoView>): ConvoGetListConvosResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get convos(): KtList<ConvoDefsConvoView>;
    set convos(value: KtList<ConvoDefsConvoView>);
}
export declare namespace ConvoGetListConvosResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetListConvosResponse;
    }
}
export declare class ConvoGetLogRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, cursor?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, cursor?: string): ConvoGetLogRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get cursor(): string;
    set cursor(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetLogRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetLogRequest;
    }
}
export declare class ConvoGetLogResponse {
    constructor(cursor: Nullable<string> | undefined, logs: KtList<ConvoDefsLogUnion>);
    copy(cursor?: Nullable<string>, logs?: KtList<ConvoDefsLogUnion>): ConvoGetLogResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get logs(): KtList<ConvoDefsLogUnion>;
    set logs(value: KtList<ConvoDefsLogUnion>);
}
export declare namespace ConvoGetLogResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetLogResponse;
    }
}
export declare class ConvoGetMessagesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, limit?: Nullable<number>, cursor?: Nullable<string>): ConvoGetMessagesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoGetMessagesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetMessagesRequest;
    }
}
export declare class ConvoGetMessagesResponse {
    constructor(cursor: Nullable<string> | undefined, messages: KtList<ConvoDefsMessageUnion>);
    copy(cursor?: Nullable<string>, messages?: KtList<ConvoDefsMessageUnion>): ConvoGetMessagesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get messages(): KtList<ConvoDefsMessageUnion>;
    set messages(value: KtList<ConvoDefsMessageUnion>);
}
export declare namespace ConvoGetMessagesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoGetMessagesResponse;
    }
}
export declare class ConvoLeaveConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoLeaveConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoLeaveConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoLeaveConvoRequest;
    }
}
export declare class ConvoLeaveConvoResponse {
    constructor(convoId: string, rev: string);
    copy(convoId?: string, rev?: string): ConvoLeaveConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convoId(): string;
    set convoId(value: string);
    get rev(): string;
    set rev(value: string);
}
export declare namespace ConvoLeaveConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoLeaveConvoResponse;
    }
}
export declare class ConvoLockConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoLockConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoLockConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoLockConvoRequest;
    }
}
export declare class ConvoLockConvoResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoLockConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoLockConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoLockConvoResponse;
    }
}
export declare class ConvoMuteConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoMuteConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoMuteConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoMuteConvoRequest;
    }
}
export declare class ConvoMuteConvoResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoMuteConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoMuteConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoMuteConvoResponse;
    }
}
export declare class ConvoRemoveReactionRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId: string, messageId: string, value: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, messageId?: string, value?: string): ConvoRemoveReactionRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    get messageId(): string;
    get value(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoRemoveReactionRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoRemoveReactionRequest;
    }
}
export declare class ConvoRemoveReactionResponse {
    constructor(message: ConvoDefsMessageView);
    copy(message?: ConvoDefsMessageView): ConvoRemoveReactionResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get message(): ConvoDefsMessageView;
}
export declare namespace ConvoRemoveReactionResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoRemoveReactionResponse;
    }
}
export declare class ConvoSendMessageRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, message?: Nullable<ConvoDefsMessageInput>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, message?: Nullable<ConvoDefsMessageInput>): ConvoSendMessageRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get message(): Nullable<ConvoDefsMessageInput>;
    set message(value: Nullable<ConvoDefsMessageInput>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoSendMessageRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoSendMessageRequest;
    }
}
export declare class ConvoUnlockConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoUnlockConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoUnlockConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoUnlockConvoRequest;
    }
}
export declare class ConvoUnlockConvoResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoUnlockConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoUnlockConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoUnlockConvoResponse;
    }
}
export declare class ConvoUnmuteConvoRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): ConvoUnmuteConvoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoUnmuteConvoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoUnmuteConvoRequest;
    }
}
export declare class ConvoUnmuteConvoResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoUnmuteConvoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoUnmuteConvoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoUnmuteConvoResponse;
    }
}
export declare class ConvoUpdateReadRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, messageId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, messageId?: string): ConvoUpdateReadRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get messageId(): string;
    set messageId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ConvoUpdateReadRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoUpdateReadRequest;
    }
}
export declare class ConvoUpdateReadResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): ConvoUpdateReadResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace ConvoUpdateReadResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoUpdateReadResponse;
    }
}
export declare class ActorDefsDirectConvoMember extends ActorDefsProfileViewBasicKindUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ActorDefsDirectConvoMember;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ActorDefsDirectConvoMember {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsDirectConvoMember;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsGroupConvoMember extends ActorDefsProfileViewBasicKindUnion.$metadata$.constructor {
    constructor(type: string | undefined, role: string, addedBy?: Nullable<ChatActorDefsProfileViewBasic>);
    copy(type?: string, role?: string, addedBy?: Nullable<ChatActorDefsProfileViewBasic>): ActorDefsGroupConvoMember;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get role(): string;
    get addedBy(): Nullable<ChatActorDefsProfileViewBasic>;
}
export declare namespace ActorDefsGroupConvoMember {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsGroupConvoMember;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsPastGroupConvoMember extends ActorDefsProfileViewBasicKindUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ActorDefsPastGroupConvoMember;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ActorDefsPastGroupConvoMember {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsPastGroupConvoMember;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ChatActorDefsProfileViewBasic {
    constructor(did?: string, handle?: string, displayName?: Nullable<string>, avatar?: Nullable<string>, associated?: Nullable<ActorDefsProfileAssociated>, viewer?: Nullable<ActorDefsViewerState>, labels?: Nullable<KtList<LabelDefsLabel>>, chatDisabled?: boolean, verification?: Nullable<ActorDefsVerificationState>, kind?: Nullable<ActorDefsProfileViewBasicKindUnion>);
    copy(did?: string, handle?: string, displayName?: Nullable<string>, avatar?: Nullable<string>, associated?: Nullable<ActorDefsProfileAssociated>, viewer?: Nullable<ActorDefsViewerState>, labels?: Nullable<KtList<LabelDefsLabel>>, chatDisabled?: boolean, verification?: Nullable<ActorDefsVerificationState>, kind?: Nullable<ActorDefsProfileViewBasicKindUnion>): ChatActorDefsProfileViewBasic;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    set did(value: string);
    get handle(): string;
    set handle(value: string);
    get displayName(): Nullable<string>;
    set displayName(value: Nullable<string>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get associated(): Nullable<ActorDefsProfileAssociated>;
    set associated(value: Nullable<ActorDefsProfileAssociated>);
    get viewer(): Nullable<ActorDefsViewerState>;
    set viewer(value: Nullable<ActorDefsViewerState>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get chatDisabled(): boolean;
    set chatDisabled(value: boolean);
    get verification(): Nullable<ActorDefsVerificationState>;
    set verification(value: Nullable<ActorDefsVerificationState>);
    get kind(): Nullable<ActorDefsProfileViewBasicKindUnion>;
    set kind(value: Nullable<ActorDefsProfileViewBasicKindUnion>);
}
export declare namespace ChatActorDefsProfileViewBasic {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ChatActorDefsProfileViewBasic;
    }
}
export declare abstract class ActorDefsProfileViewBasicKindUnion {
    constructor();
    abstract get type(): string;
    get asDirectConvoMember(): Nullable<ActorDefsDirectConvoMember>;
    get asGroupConvoMember(): Nullable<ActorDefsGroupConvoMember>;
    get asPastGroupConvoMember(): Nullable<ActorDefsPastGroupConvoMember>;
}
export declare namespace ActorDefsProfileViewBasicKindUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileViewBasicKindUnion;
    }
}
export declare class ServerCreateSessionRequest implements MapRequest {
    constructor(identifier?: Nullable<string>, password?: Nullable<string>, authFactorToken?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(identifier?: Nullable<string>, password?: Nullable<string>, authFactorToken?: Nullable<string>): ServerCreateSessionRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get identifier(): Nullable<string>;
    set identifier(value: Nullable<string>);
    get password(): Nullable<string>;
    set password(value: Nullable<string>);
    get authFactorToken(): Nullable<string>;
    set authFactorToken(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ServerCreateSessionRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ServerCreateSessionRequest;
    }
}
export declare class ServerCreateSessionResponse {
    constructor(accessJwt?: string, refreshJwt?: string, handle?: string, did?: string, email?: Nullable<string>, emailConfirmed?: Nullable<boolean>, emailAuthFactor?: Nullable<boolean>, didDoc?: Nullable<DidDocUnion>, active?: Nullable<boolean>);
    copy(accessJwt?: string, refreshJwt?: string, handle?: string, did?: string, email?: Nullable<string>, emailConfirmed?: Nullable<boolean>, emailAuthFactor?: Nullable<boolean>, didDoc?: Nullable<DidDocUnion>, active?: Nullable<boolean>): ServerCreateSessionResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get accessJwt(): string;
    set accessJwt(value: string);
    get refreshJwt(): string;
    set refreshJwt(value: string);
    get handle(): string;
    set handle(value: string);
    get did(): string;
    set did(value: string);
    get email(): Nullable<string>;
    set email(value: Nullable<string>);
    get emailConfirmed(): Nullable<boolean>;
    set emailConfirmed(value: Nullable<boolean>);
    get emailAuthFactor(): Nullable<boolean>;
    set emailAuthFactor(value: Nullable<boolean>);
    get didDoc(): Nullable<DidDocUnion>;
    set didDoc(value: Nullable<DidDocUnion>);
    get active(): Nullable<boolean>;
    set active(value: Nullable<boolean>);
}
export declare namespace ServerCreateSessionResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ServerCreateSessionResponse;
    }
}
export declare class ServerGetServiceAuthRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, aud: string, exp?: Nullable<bigint>, lxm?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, aud?: string, exp?: Nullable<bigint>, lxm?: Nullable<string>): ServerGetServiceAuthRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get aud(): string;
    get exp(): Nullable<bigint>;
    get lxm(): Nullable<string>;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ServerGetServiceAuthRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ServerGetServiceAuthRequest;
    }
}
export declare class ServerGetServiceAuthResponse {
    constructor(token?: string);
    copy(token?: string): ServerGetServiceAuthResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get token(): string;
    set token(value: string);
}
export declare namespace ServerGetServiceAuthResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ServerGetServiceAuthResponse;
    }
}
export declare class ServerGetSessionResponse {
    constructor(handle?: string, did?: string, email?: Nullable<string>, emailConfirmed?: Nullable<boolean>, emailAuthFactor?: Nullable<boolean>, didDoc?: Nullable<DidDocUnion>, active?: Nullable<boolean>);
    copy(handle?: string, did?: string, email?: Nullable<string>, emailConfirmed?: Nullable<boolean>, emailAuthFactor?: Nullable<boolean>, didDoc?: Nullable<DidDocUnion>, active?: Nullable<boolean>): ServerGetSessionResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get handle(): string;
    set handle(value: string);
    get did(): string;
    set did(value: string);
    get email(): Nullable<string>;
    set email(value: Nullable<string>);
    get emailConfirmed(): Nullable<boolean>;
    set emailConfirmed(value: Nullable<boolean>);
    get emailAuthFactor(): Nullable<boolean>;
    set emailAuthFactor(value: Nullable<boolean>);
    get didDoc(): Nullable<DidDocUnion>;
    set didDoc(value: Nullable<DidDocUnion>);
    get active(): Nullable<boolean>;
    set active(value: Nullable<boolean>);
}
export declare namespace ServerGetSessionResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ServerGetSessionResponse;
    }
}
export declare class ServerRefreshSessionResponse {
    constructor(accessJwt?: string, refreshJwt?: string, handle?: string, did?: string, didDoc?: Nullable<DidDocUnion>, active?: Nullable<boolean>);
    copy(accessJwt?: string, refreshJwt?: string, handle?: string, did?: string, didDoc?: Nullable<DidDocUnion>, active?: Nullable<boolean>): ServerRefreshSessionResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get accessJwt(): string;
    set accessJwt(value: string);
    get refreshJwt(): string;
    set refreshJwt(value: string);
    get handle(): string;
    set handle(value: string);
    get did(): string;
    set did(value: string);
    get didDoc(): Nullable<DidDocUnion>;
    set didDoc(value: Nullable<DidDocUnion>);
    get active(): Nullable<boolean>;
    set active(value: Nullable<boolean>);
}
export declare namespace ServerRefreshSessionResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ServerRefreshSessionResponse;
    }
}
export declare interface ATProtocol {
    identity(): IdentityResource;
    server(): ServerResource;
    repo(): RepoResource;
    moderation(): ModerationResource;
    xrpc(): XrpcResource;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.ATProtocol": unique symbol;
    };
}
export declare class ATProtocolConfig {
    constructor();
    get pdsUri(): string;
    set pdsUri(value: string);
    get updatePdsUri(): boolean;
    set updatePdsUri(value: boolean);
    get skipSSLValidation(): boolean;
    set skipSSLValidation(value: boolean);
}
export declare namespace ATProtocolConfig {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ATProtocolConfig;
    }
}
export declare abstract class ATProtocolFactory {
    static readonly getInstance: () => typeof ATProtocolFactory.$metadata$.type;
    private constructor();
}
export declare namespace ATProtocolFactory {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        abstract class type extends KtSingleton<constructor>() {
            private constructor();
        }
        abstract class constructor {
            instanceFromUri(uri: string): ATProtocol;
            instanceFromConfig(config: ATProtocolConfig): ATProtocol;
            private constructor();
        }
    }
}
export declare interface Bluesky extends ATProtocol {
    actor(): ActorResource;
    feed(): FeedResource;
    graph(): GraphResource;
    labeler(): LabelerResource;
    notification(): NotificationResource;
    unspecced(): UnspeccedResource;
    video(): VideoResource;
    convo(): ConvoResource;
    group(): GroupResource;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.Bluesky": unique symbol;
    } & ATProtocol["__doNotUseOrImplementIt"];
}
export declare class BlueskyConfig extends ATProtocolConfig.$metadata$.constructor {
    constructor();
    get videoServiceUri(): string;
    set videoServiceUri(value: string);
    get videoServiceDid(): string;
    set videoServiceDid(value: string);
}
export declare namespace BlueskyConfig {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => BlueskyConfig;
    }
}
export declare abstract class BlueskyFactory {
    static readonly getInstance: () => typeof BlueskyFactory.$metadata$.type;
    private constructor();
}
export declare namespace BlueskyFactory {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        abstract class type extends KtSingleton<constructor>() {
            private constructor();
        }
        abstract class constructor {
            instanceFromUri(uri: string): Bluesky;
            instanceFromConfig(config?: BlueskyConfig): Bluesky;
            private constructor();
        }
    }
}
export declare interface PLCDirectory {
    DIDDetails(did: string): Promise<Response<DIDDetails>>;
    DIDLogs(did: string): Promise<Response<KtList<DIDLog>>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.PLCDirectory": unique symbol;
    };
}
export declare abstract class PLCDirectoryFactory {
    static readonly getInstance: () => typeof PLCDirectoryFactory.$metadata$.type;
    private constructor();
}
export declare namespace PLCDirectoryFactory {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        abstract class type extends KtSingleton<constructor>() {
            private constructor();
        }
        abstract class constructor {
            instance(): PLCDirectory;
            instanceFromUri(uri: string): PLCDirectory;
            private constructor();
        }
    }
}
export declare class RichtextFacet {
    constructor(type?: string, index?: Nullable<RichtextFacetByteSlice>, features?: Nullable<KtMutableList<RichtextFacetFeatureUnion>>);
    copy(type?: string, index?: Nullable<RichtextFacetByteSlice>, features?: Nullable<KtMutableList<RichtextFacetFeatureUnion>>): RichtextFacet;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get index(): Nullable<RichtextFacetByteSlice>;
    set index(value: Nullable<RichtextFacetByteSlice>);
    get features(): Nullable<KtMutableList<RichtextFacetFeatureUnion>>;
    set features(value: Nullable<KtMutableList<RichtextFacetFeatureUnion>>);
}
export declare namespace RichtextFacet {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RichtextFacet;
    }
}
export declare class RichtextFacetByteSlice {
    constructor(byteStart?: Nullable<number>, byteEnd?: Nullable<number>);
    copy(byteStart?: Nullable<number>, byteEnd?: Nullable<number>): RichtextFacetByteSlice;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get byteStart(): Nullable<number>;
    set byteStart(value: Nullable<number>);
    get byteEnd(): Nullable<number>;
    set byteEnd(value: Nullable<number>);
}
export declare namespace RichtextFacetByteSlice {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RichtextFacetByteSlice;
    }
}
export declare abstract class RichtextFacetFeatureUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asLink(): Nullable<RichtextFacetLink>;
    get asMention(): Nullable<RichtextFacetMention>;
    get asTag(): Nullable<RichtextFacetTag>;
}
export declare namespace RichtextFacetFeatureUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RichtextFacetFeatureUnion;
    }
}
export declare class RichtextFacetLink extends RichtextFacetFeatureUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>);
    copy(type?: string, uri?: Nullable<string>): RichtextFacetLink;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
}
export declare namespace RichtextFacetLink {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RichtextFacetLink;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class RichtextFacetMention extends RichtextFacetFeatureUnion.$metadata$.constructor {
    constructor(type?: string, did?: Nullable<string>);
    copy(type?: string, did?: Nullable<string>): RichtextFacetMention;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get did(): Nullable<string>;
    set did(value: Nullable<string>);
}
export declare namespace RichtextFacetMention {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RichtextFacetMention;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class RichtextFacetTag extends RichtextFacetFeatureUnion.$metadata$.constructor {
    constructor(type?: string, tag?: string);
    copy(type?: string, tag?: string): RichtextFacetTag;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get tag(): string;
    set tag(value: string);
}
export declare namespace RichtextFacetTag {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RichtextFacetTag;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare interface XrpcResource {
    query(request: XrpcQueryRequest): Promise<Response<any/* JsonElement */>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.XrpcResource": unique symbol;
    };
}
export declare abstract class DidDocUnion {
    constructor();
    get asDIDDetails(): Nullable<DIDDetails>;
}
export declare namespace DidDocUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DidDocUnion;
    }
}
export declare class Blob {
    constructor(type?: string, ref?: Nullable<BlobRef>, mimeType?: Nullable<string>, size?: Nullable<number>);
    copy(type?: string, ref?: Nullable<BlobRef>, mimeType?: Nullable<string>, size?: Nullable<number>): Blob;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get ref(): Nullable<BlobRef>;
    set ref(value: Nullable<BlobRef>);
    get mimeType(): Nullable<string>;
    set mimeType(value: Nullable<string>);
    get size(): Nullable<number>;
    set size(value: Nullable<number>);
}
export declare namespace Blob {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => Blob;
    }
}
export declare class BlobRef {
    constructor(link?: Nullable<string>);
    copy(link?: Nullable<string>): BlobRef;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get link(): Nullable<string>;
    set link(value: Nullable<string>);
}
export declare namespace BlobRef {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => BlobRef;
    }
}
export declare class Error {
    constructor(message?: string, error?: string);
    copy(message?: string, error?: string): Error;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get message(): string;
    set message(value: string);
    get error(): string;
    set error(value: string);
}
export declare namespace Error {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => Error;
    }
}
export declare abstract class RecordUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asActorProfile(): Nullable<ActorProfile>;
    get asActorLink(): Nullable<ActorLink>;
    get asGraphFollow(): Nullable<GraphFollow>;
    get asGraphBlock(): Nullable<GraphBlock>;
    get asFeedLike(): Nullable<FeedLike>;
    get asFeedPost(): Nullable<FeedPost>;
    get asFeedRepost(): Nullable<FeedRepost>;
    get asGraphListItem(): Nullable<GraphListItem>;
    get asGraphList(): Nullable<GraphList>;
    get asGraphStarterPack(): Nullable<GraphStarterPack>;
}
export declare namespace RecordUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RecordUnion;
    }
}
export declare interface AuthProvider {
    readonly did: string;
    readonly pdsDid: string;
    acceptLabelers: KtList<string>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.auth.AuthProvider": unique symbol;
    };
}
export declare class DIDDetails extends DidDocUnion.$metadata$.constructor {
    constructor(id?: Nullable<string>, alsoKnownAs?: Nullable<KtList<string>>, verificationMethod?: Nullable<KtList<DIDDetailsVerificationMethod>>, service?: Nullable<KtList<DIDDetailsService>>);
    pdsEndpoint(): Nullable<string>;
    copy(id?: Nullable<string>, alsoKnownAs?: Nullable<KtList<string>>, verificationMethod?: Nullable<KtList<DIDDetailsVerificationMethod>>, service?: Nullable<KtList<DIDDetailsService>>): DIDDetails;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get id(): Nullable<string>;
    set id(value: Nullable<string>);
    get alsoKnownAs(): Nullable<KtList<string>>;
    set alsoKnownAs(value: Nullable<KtList<string>>);
    get verificationMethod(): Nullable<KtList<DIDDetailsVerificationMethod>>;
    set verificationMethod(value: Nullable<KtList<DIDDetailsVerificationMethod>>);
    get service(): Nullable<KtList<DIDDetailsService>>;
    set service(value: Nullable<KtList<DIDDetailsService>>);
}
export declare namespace DIDDetails {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDDetails;
    }
}
export declare class DIDDetailsService {
    constructor(id?: Nullable<string>, type?: Nullable<string>, serviceEndpoint?: Nullable<string>);
    copy(id?: Nullable<string>, type?: Nullable<string>, serviceEndpoint?: Nullable<string>): DIDDetailsService;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get id(): Nullable<string>;
    set id(value: Nullable<string>);
    get type(): Nullable<string>;
    set type(value: Nullable<string>);
    get serviceEndpoint(): Nullable<string>;
    set serviceEndpoint(value: Nullable<string>);
}
export declare namespace DIDDetailsService {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDDetailsService;
    }
}
export declare class DIDDetailsVerificationMethod {
    constructor(id?: Nullable<string>, type?: Nullable<string>, controller?: Nullable<string>, publicKeyMultibase?: Nullable<string>);
    copy(id?: Nullable<string>, type?: Nullable<string>, controller?: Nullable<string>, publicKeyMultibase?: Nullable<string>): DIDDetailsVerificationMethod;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get id(): Nullable<string>;
    set id(value: Nullable<string>);
    get type(): Nullable<string>;
    set type(value: Nullable<string>);
    get controller(): Nullable<string>;
    set controller(value: Nullable<string>);
    get publicKeyMultibase(): Nullable<string>;
    set publicKeyMultibase(value: Nullable<string>);
}
export declare namespace DIDDetailsVerificationMethod {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDDetailsVerificationMethod;
    }
}
export declare class DIDLog {
    constructor(sig?: Nullable<string>, prev?: Nullable<string>, type?: Nullable<string>, services?: Nullable<DIDLogService>, alsoKnownAs?: Nullable<KtList<string>>, rotationKeys?: Nullable<KtList<string>>, verificationMethods?: Nullable<DIDLogVerificationMethods>);
    copy(sig?: Nullable<string>, prev?: Nullable<string>, type?: Nullable<string>, services?: Nullable<DIDLogService>, alsoKnownAs?: Nullable<KtList<string>>, rotationKeys?: Nullable<KtList<string>>, verificationMethods?: Nullable<DIDLogVerificationMethods>): DIDLog;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get sig(): Nullable<string>;
    set sig(value: Nullable<string>);
    get prev(): Nullable<string>;
    set prev(value: Nullable<string>);
    get type(): Nullable<string>;
    set type(value: Nullable<string>);
    get services(): Nullable<DIDLogService>;
    set services(value: Nullable<DIDLogService>);
    get alsoKnownAs(): Nullable<KtList<string>>;
    set alsoKnownAs(value: Nullable<KtList<string>>);
    get rotationKeys(): Nullable<KtList<string>>;
    set rotationKeys(value: Nullable<KtList<string>>);
    get verificationMethods(): Nullable<DIDLogVerificationMethods>;
    set verificationMethods(value: Nullable<DIDLogVerificationMethods>);
}
export declare namespace DIDLog {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDLog;
    }
}
export declare class DIDLogPDS {
    constructor(type?: Nullable<string>, endpoint?: Nullable<string>);
    copy(type?: Nullable<string>, endpoint?: Nullable<string>): DIDLogPDS;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): Nullable<string>;
    set type(value: Nullable<string>);
    get endpoint(): Nullable<string>;
    set endpoint(value: Nullable<string>);
}
export declare namespace DIDLogPDS {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDLogPDS;
    }
}
export declare class DIDLogService {
    constructor(atprotoPDS?: Nullable<DIDLogPDS>);
    copy(atprotoPDS?: Nullable<DIDLogPDS>): DIDLogService;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get atprotoPDS(): Nullable<DIDLogPDS>;
    set atprotoPDS(value: Nullable<DIDLogPDS>);
}
export declare namespace DIDLogService {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDLogService;
    }
}
export declare class DIDLogVerificationMethods {
    constructor(atproto?: Nullable<string>);
    copy(atproto?: Nullable<string>): DIDLogVerificationMethods;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get atproto(): Nullable<string>;
    set atproto(value: Nullable<string>);
}
export declare namespace DIDLogVerificationMethods {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => DIDLogVerificationMethods;
    }
}
export declare class RepoCommitMeta {
    constructor(cid?: string, rev?: string);
    copy(cid?: string, rev?: string): RepoCommitMeta;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cid(): string;
    set cid(value: string);
    get rev(): string;
    set rev(value: string);
}
export declare namespace RepoCommitMeta {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoCommitMeta;
    }
}
export declare class RepoListRecordsRecord {
    constructor(uri?: Nullable<string>, cid?: Nullable<string>, value?: Nullable<RecordUnion>);
    copy(uri?: Nullable<string>, cid?: Nullable<string>, value?: Nullable<RecordUnion>): RepoListRecordsRecord;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get value(): Nullable<RecordUnion>;
    set value(value: Nullable<RecordUnion>);
}
export declare namespace RepoListRecordsRecord {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoListRecordsRecord;
    }
}
export declare class RepoRef extends ModerationSubjectUnion.$metadata$.constructor {
    constructor(did: string);
    copy(did?: string): RepoRef;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    get type(): string;
}
export declare namespace RepoRef {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoRef;
    }
}
export declare class RepoStrongRef extends ModerationSubjectUnion.$metadata$.constructor {
    constructor(uri?: string, cid?: string);
    copy(uri?: string, cid?: string): RepoStrongRef;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    get cid(): string;
    get type(): string;
}
export declare namespace RepoStrongRef {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoStrongRef;
    }
}
export declare class GroupAddMembersRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, members?: KtList<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, members?: KtList<string>): GroupAddMembersRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get members(): KtList<string>;
    set members(value: KtList<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupAddMembersRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupAddMembersRequest;
    }
}
export declare class GroupAddMembersResponse {
    constructor(convo: ConvoDefsConvoView, addedMembers?: Nullable<KtList<ChatActorDefsProfileViewBasic>>);
    copy(convo?: ConvoDefsConvoView, addedMembers?: Nullable<KtList<ChatActorDefsProfileViewBasic>>): GroupAddMembersResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
    get addedMembers(): Nullable<KtList<ChatActorDefsProfileViewBasic>>;
    set addedMembers(value: Nullable<KtList<ChatActorDefsProfileViewBasic>>);
}
export declare namespace GroupAddMembersResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupAddMembersResponse;
    }
}
export declare class GroupApproveJoinRequestRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, member?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, member?: string): GroupApproveJoinRequestRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get member(): string;
    set member(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupApproveJoinRequestRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupApproveJoinRequestRequest;
    }
}
export declare class GroupApproveJoinRequestResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): GroupApproveJoinRequestResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace GroupApproveJoinRequestResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupApproveJoinRequestResponse;
    }
}
export declare class GroupCreateGroupRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, members?: KtList<string>, name?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, members?: KtList<string>, name?: string): GroupCreateGroupRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get members(): KtList<string>;
    set members(value: KtList<string>);
    get name(): string;
    set name(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupCreateGroupRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupCreateGroupRequest;
    }
}
export declare class GroupCreateGroupResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): GroupCreateGroupResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace GroupCreateGroupResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupCreateGroupResponse;
    }
}
export declare class GroupCreateJoinLinkRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, joinRule?: string, requireApproval?: Nullable<boolean>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, joinRule?: string, requireApproval?: Nullable<boolean>): GroupCreateJoinLinkRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get joinRule(): string;
    set joinRule(value: string);
    get requireApproval(): Nullable<boolean>;
    set requireApproval(value: Nullable<boolean>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupCreateJoinLinkRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupCreateJoinLinkRequest;
    }
}
export declare class GroupCreateJoinLinkResponse {
    constructor(joinLink: GroupDefsJoinLinkView);
    copy(joinLink?: GroupDefsJoinLinkView): GroupCreateJoinLinkResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get joinLink(): GroupDefsJoinLinkView;
    set joinLink(value: GroupDefsJoinLinkView);
}
export declare namespace GroupCreateJoinLinkResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupCreateJoinLinkResponse;
    }
}
export declare class GroupDisableJoinLinkRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): GroupDisableJoinLinkRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupDisableJoinLinkRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDisableJoinLinkRequest;
    }
}
export declare class GroupDisableJoinLinkResponse {
    constructor(joinLink: GroupDefsJoinLinkView);
    copy(joinLink?: GroupDefsJoinLinkView): GroupDisableJoinLinkResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get joinLink(): GroupDefsJoinLinkView;
    set joinLink(value: GroupDefsJoinLinkView);
}
export declare namespace GroupDisableJoinLinkResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDisableJoinLinkResponse;
    }
}
export declare class GroupEditGroupRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, name?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, name?: string): GroupEditGroupRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get name(): string;
    set name(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupEditGroupRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupEditGroupRequest;
    }
}
export declare class GroupEditGroupResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): GroupEditGroupResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace GroupEditGroupResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupEditGroupResponse;
    }
}
export declare class GroupEditJoinLinkRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, requireApproval?: Nullable<boolean>, joinRule?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, requireApproval?: Nullable<boolean>, joinRule?: Nullable<string>): GroupEditJoinLinkRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get requireApproval(): Nullable<boolean>;
    set requireApproval(value: Nullable<boolean>);
    get joinRule(): Nullable<string>;
    set joinRule(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupEditJoinLinkRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupEditJoinLinkRequest;
    }
}
export declare class GroupEditJoinLinkResponse {
    constructor(joinLink: GroupDefsJoinLinkView);
    copy(joinLink?: GroupDefsJoinLinkView): GroupEditJoinLinkResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get joinLink(): GroupDefsJoinLinkView;
    set joinLink(value: GroupDefsJoinLinkView);
}
export declare namespace GroupEditJoinLinkResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupEditJoinLinkResponse;
    }
}
export declare class GroupEnableJoinLinkRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): GroupEnableJoinLinkRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupEnableJoinLinkRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupEnableJoinLinkRequest;
    }
}
export declare class GroupEnableJoinLinkResponse {
    constructor(joinLink: GroupDefsJoinLinkView);
    copy(joinLink?: GroupDefsJoinLinkView): GroupEnableJoinLinkResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get joinLink(): GroupDefsJoinLinkView;
    set joinLink(value: GroupDefsJoinLinkView);
}
export declare namespace GroupEnableJoinLinkResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupEnableJoinLinkResponse;
    }
}
export declare class GroupGetJoinLinkPreviewsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, codes?: KtList<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, codes?: KtList<string>): GroupGetJoinLinkPreviewsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get codes(): KtList<string>;
    set codes(value: KtList<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupGetJoinLinkPreviewsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupGetJoinLinkPreviewsRequest;
    }
}
export declare class GroupGetJoinLinkPreviewsResponse {
    constructor(joinLinkPreviews: KtList<GroupDefsJoinLinkPreviewUnion>);
    copy(joinLinkPreviews?: KtList<GroupDefsJoinLinkPreviewUnion>): GroupGetJoinLinkPreviewsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get joinLinkPreviews(): KtList<GroupDefsJoinLinkPreviewUnion>;
    set joinLinkPreviews(value: KtList<GroupDefsJoinLinkPreviewUnion>);
}
export declare namespace GroupGetJoinLinkPreviewsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupGetJoinLinkPreviewsResponse;
    }
}
export declare class GroupListJoinRequestsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, limit?: Nullable<number>, cursor?: Nullable<string>): GroupListJoinRequestsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupListJoinRequestsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupListJoinRequestsRequest;
    }
}
export declare class GroupListJoinRequestsResponse {
    constructor(cursor: Nullable<string> | undefined, requests: KtList<GroupDefsJoinRequestView>);
    copy(cursor?: Nullable<string>, requests?: KtList<GroupDefsJoinRequestView>): GroupListJoinRequestsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get requests(): KtList<GroupDefsJoinRequestView>;
    set requests(value: KtList<GroupDefsJoinRequestView>);
}
export declare namespace GroupListJoinRequestsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupListJoinRequestsResponse;
    }
}
export declare class GroupListMutualGroupsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, subject?: string, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, subject?: string, limit?: Nullable<number>, cursor?: Nullable<string>): GroupListMutualGroupsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get subject(): string;
    set subject(value: string);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupListMutualGroupsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupListMutualGroupsRequest;
    }
}
export declare class GroupListMutualGroupsResponse {
    constructor(cursor: Nullable<string> | undefined, convos: KtList<ConvoDefsConvoView>);
    copy(cursor?: Nullable<string>, convos?: KtList<ConvoDefsConvoView>): GroupListMutualGroupsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get convos(): KtList<ConvoDefsConvoView>;
    set convos(value: KtList<ConvoDefsConvoView>);
}
export declare namespace GroupListMutualGroupsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupListMutualGroupsResponse;
    }
}
export declare class GroupRejectJoinRequestRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, member?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, member?: string): GroupRejectJoinRequestRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get member(): string;
    set member(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupRejectJoinRequestRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupRejectJoinRequestRequest;
    }
}
export declare class GroupRemoveMembersRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string, members?: KtList<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string, members?: KtList<string>): GroupRemoveMembersRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    get members(): KtList<string>;
    set members(value: KtList<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupRemoveMembersRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupRemoveMembersRequest;
    }
}
export declare class GroupRemoveMembersResponse {
    constructor(convo: ConvoDefsConvoView);
    copy(convo?: ConvoDefsConvoView): GroupRemoveMembersResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convo(): ConvoDefsConvoView;
    set convo(value: ConvoDefsConvoView);
}
export declare namespace GroupRemoveMembersResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupRemoveMembersResponse;
    }
}
export declare class GroupRequestJoinRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, code?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, code?: string): GroupRequestJoinRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get code(): string;
    set code(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupRequestJoinRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupRequestJoinRequest;
    }
}
export declare class GroupRequestJoinResponse {
    constructor(status: string, convo?: Nullable<ConvoDefsConvoView>);
    copy(status?: string, convo?: Nullable<ConvoDefsConvoView>): GroupRequestJoinResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get status(): string;
    set status(value: string);
    get convo(): Nullable<ConvoDefsConvoView>;
    set convo(value: Nullable<ConvoDefsConvoView>);
}
export declare namespace GroupRequestJoinResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupRequestJoinResponse;
    }
}
export declare class GroupUpdateJoinRequestsReadRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): GroupUpdateJoinRequestsReadRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupUpdateJoinRequestsReadRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupUpdateJoinRequestsReadRequest;
    }
}
export declare class GroupWithdrawJoinRequestRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, convoId?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, convoId?: string): GroupWithdrawJoinRequestRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get convoId(): string;
    set convoId(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GroupWithdrawJoinRequestRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupWithdrawJoinRequestRequest;
    }
}
export declare interface ConvoResource {
    getConvo(request: ConvoGetConvoRequest): Promise<Response<ConvoGetConvoResponse>>;
    getConvoForMembers(request: ConvoGetConvoForMembersRequest): Promise<Response<ConvoGetConvoForMembersResponse>>;
    getLog(request: ConvoGetLogRequest): Promise<Response<ConvoGetLogResponse>>;
    getMessages(request: ConvoGetMessagesRequest): Promise<Response<ConvoGetMessagesResponse>>;
    getListConvos(request: ConvoGetListConvosRequest): Promise<Response<ConvoGetListConvosResponse>>;
    sendMessage(request: ConvoSendMessageRequest): Promise<Response<ConvoDefsMessageView>>;
    updateRead(request: ConvoUpdateReadRequest): Promise<Response<ConvoUpdateReadResponse>>;
    muteConvo(request: ConvoMuteConvoRequest): Promise<Response<ConvoMuteConvoResponse>>;
    unmuteConvo(request: ConvoUnmuteConvoRequest): Promise<Response<ConvoUnmuteConvoResponse>>;
    deleteMessageForSelf(request: ConvoDeleteMessageForSelfRequest): Promise<Response<ConvoDefsDeletedMessageView>>;
    leaveConvo(request: ConvoLeaveConvoRequest): Promise<Response<ConvoLeaveConvoResponse>>;
    addReaction(request: ConvoAddReactionRequest): Promise<Response<ConvoAddReactionResponse>>;
    removeReaction(request: ConvoRemoveReactionRequest): Promise<Response<ConvoRemoveReactionResponse>>;
    acceptConvo(request: ConvoAcceptConvoRequest): Promise<Response<ConvoAcceptConvoResponse>>;
    lockConvo(request: ConvoLockConvoRequest): Promise<Response<ConvoLockConvoResponse>>;
    unlockConvo(request: ConvoUnlockConvoRequest): Promise<Response<ConvoUnlockConvoResponse>>;
    getConvoMembers(request: ConvoGetConvoMembersRequest): Promise<Response<ConvoGetConvoMembersResponse>>;
    getConvoAvailability(request: ConvoGetConvoAvailabilityRequest): Promise<Response<ConvoGetConvoAvailabilityResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.chat.bsky.ConvoResource": unique symbol;
    };
}
export declare interface GroupResource {
    createGroup(request: GroupCreateGroupRequest): Promise<Response<GroupCreateGroupResponse>>;
    addMembers(request: GroupAddMembersRequest): Promise<Response<GroupAddMembersResponse>>;
    removeMembers(request: GroupRemoveMembersRequest): Promise<Response<GroupRemoveMembersResponse>>;
    editGroup(request: GroupEditGroupRequest): Promise<Response<GroupEditGroupResponse>>;
    requestJoin(request: GroupRequestJoinRequest): Promise<Response<GroupRequestJoinResponse>>;
    withdrawJoinRequest(request: GroupWithdrawJoinRequestRequest): Promise<ResponseUnit>;
    listJoinRequests(request: GroupListJoinRequestsRequest): Promise<Response<GroupListJoinRequestsResponse>>;
    approveJoinRequest(request: GroupApproveJoinRequestRequest): Promise<Response<GroupApproveJoinRequestResponse>>;
    rejectJoinRequest(request: GroupRejectJoinRequestRequest): Promise<ResponseUnit>;
    updateJoinRequestsRead(request: GroupUpdateJoinRequestsReadRequest): Promise<ResponseUnit>;
    createJoinLink(request: GroupCreateJoinLinkRequest): Promise<Response<GroupCreateJoinLinkResponse>>;
    editJoinLink(request: GroupEditJoinLinkRequest): Promise<Response<GroupEditJoinLinkResponse>>;
    enableJoinLink(request: GroupEnableJoinLinkRequest): Promise<Response<GroupEnableJoinLinkResponse>>;
    disableJoinLink(request: GroupDisableJoinLinkRequest): Promise<Response<GroupDisableJoinLinkResponse>>;
    getJoinLinkPreviews(request: GroupGetJoinLinkPreviewsRequest): Promise<Response<GroupGetJoinLinkPreviewsResponse>>;
    listMutualGroups(request: GroupListMutualGroupsRequest): Promise<Response<GroupListMutualGroupsResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.chat.bsky.GroupResource": unique symbol;
    };
}
export declare class ActorDefsAdultContentPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, enabled?: boolean);
    copy(type?: string, enabled?: boolean): ActorDefsAdultContentPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get enabled(): boolean;
    set enabled(value: boolean);
}
export declare namespace ActorDefsAdultContentPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsAdultContentPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsContentLabelPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, label?: string, visibility?: string);
    copy(type?: string, label?: string, visibility?: string): ActorDefsContentLabelPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get label(): string;
    set label(value: string);
    get visibility(): string;
    set visibility(value: string);
}
export declare namespace ActorDefsContentLabelPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsContentLabelPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsFeedViewPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, feed?: string, hideReplies?: Nullable<boolean>, hideRepliesByUnfollowed?: Nullable<boolean>, hideRepliesByLikeCount?: Nullable<number>, hideReposts?: Nullable<boolean>, hideQuotePosts?: Nullable<boolean>);
    copy(type?: string, feed?: string, hideReplies?: Nullable<boolean>, hideRepliesByUnfollowed?: Nullable<boolean>, hideRepliesByLikeCount?: Nullable<number>, hideReposts?: Nullable<boolean>, hideQuotePosts?: Nullable<boolean>): ActorDefsFeedViewPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get feed(): string;
    set feed(value: string);
    get hideReplies(): Nullable<boolean>;
    set hideReplies(value: Nullable<boolean>);
    get hideRepliesByUnfollowed(): Nullable<boolean>;
    set hideRepliesByUnfollowed(value: Nullable<boolean>);
    get hideRepliesByLikeCount(): Nullable<number>;
    set hideRepliesByLikeCount(value: Nullable<number>);
    get hideReposts(): Nullable<boolean>;
    set hideReposts(value: Nullable<boolean>);
    get hideQuotePosts(): Nullable<boolean>;
    set hideQuotePosts(value: Nullable<boolean>);
}
export declare namespace ActorDefsFeedViewPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsFeedViewPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsKnownFollowers {
    constructor(count?: number, followers?: KtList<ActorDefsProfileViewBasic>);
    copy(count?: number, followers?: KtList<ActorDefsProfileViewBasic>): ActorDefsKnownFollowers;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get count(): number;
    get followers(): KtList<ActorDefsProfileViewBasic>;
    set followers(value: KtList<ActorDefsProfileViewBasic>);
}
export declare namespace ActorDefsKnownFollowers {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsKnownFollowers;
    }
}
export declare class ActorDefsLabelerPrefItem {
    constructor(did: string);
    copy(did?: string): ActorDefsLabelerPrefItem;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
}
export declare namespace ActorDefsLabelerPrefItem {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsLabelerPrefItem;
    }
}
export declare class ActorDefsLabelersPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, labelers?: Nullable<KtList<ActorDefsLabelerPrefItem>>);
    copy(type?: string, labelers?: Nullable<KtList<ActorDefsLabelerPrefItem>>): ActorDefsLabelersPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get labelers(): Nullable<KtList<ActorDefsLabelerPrefItem>>;
    set labelers(value: Nullable<KtList<ActorDefsLabelerPrefItem>>);
}
export declare namespace ActorDefsLabelersPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsLabelersPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsPersonalDetailsPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, birthDate?: Nullable<string>);
    copy(type?: string, birthDate?: Nullable<string>): ActorDefsPersonalDetailsPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get birthDate(): Nullable<string>;
    set birthDate(value: Nullable<string>);
}
export declare namespace ActorDefsPersonalDetailsPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsPersonalDetailsPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsPreferences {
    constructor(items?: Nullable<KtList<ActorDefsPreferencesUnion>>);
    copy(items?: Nullable<KtList<ActorDefsPreferencesUnion>>): ActorDefsPreferences;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get items(): Nullable<KtList<ActorDefsPreferencesUnion>>;
}
export declare namespace ActorDefsPreferences {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsPreferences;
    }
}
export declare abstract class ActorDefsPreferencesUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asPersonalDetailsPref(): Nullable<ActorDefsPersonalDetailsPref>;
    get asAdultContentPref(): Nullable<ActorDefsAdultContentPref>;
    get asContentLabelPref(): Nullable<ActorDefsContentLabelPref>;
    get asSavedFeedsPref(): Nullable<ActorDefsSavedFeedsPref>;
    get asSavedFeedsPrefV2(): Nullable<ActorDefsSavedFeedsPrefV2>;
    get asFeedViewPref(): Nullable<ActorDefsFeedViewPref>;
    get asThreadViewPref(): Nullable<ActorDefsThreadViewPref>;
    get asLabelersPref(): Nullable<ActorDefsLabelersPref>;
}
export declare namespace ActorDefsPreferencesUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsPreferencesUnion;
    }
}
export declare class ActorDefsProfileAssociated {
    constructor(lists?: Nullable<number>, feedgens?: Nullable<number>, labeler?: Nullable<boolean>, chat?: Nullable<ActorDefsProfileAssociatedChat>);
    copy(lists?: Nullable<number>, feedgens?: Nullable<number>, labeler?: Nullable<boolean>, chat?: Nullable<ActorDefsProfileAssociatedChat>): ActorDefsProfileAssociated;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get lists(): Nullable<number>;
    set lists(value: Nullable<number>);
    get feedgens(): Nullable<number>;
    set feedgens(value: Nullable<number>);
    get labeler(): Nullable<boolean>;
    set labeler(value: Nullable<boolean>);
    get chat(): Nullable<ActorDefsProfileAssociatedChat>;
    set chat(value: Nullable<ActorDefsProfileAssociatedChat>);
}
export declare namespace ActorDefsProfileAssociated {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileAssociated;
    }
}
export declare class ActorDefsProfileAssociatedChat {
    constructor(allowIncoming?: string);
    copy(allowIncoming?: string): ActorDefsProfileAssociatedChat;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get allowIncoming(): string;
    set allowIncoming(value: string);
}
export declare namespace ActorDefsProfileAssociatedChat {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileAssociatedChat;
    }
}
export declare class ActorDefsProfileLinkView {
    constructor(uri?: string, cid?: string, url?: string, title?: Nullable<string>, icon?: Nullable<string>, labels?: Nullable<KtList<LabelDefsLabel>>);
    copy(uri?: string, cid?: string, url?: string, title?: Nullable<string>, icon?: Nullable<string>, labels?: Nullable<KtList<LabelDefsLabel>>): ActorDefsProfileLinkView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): string;
    set cid(value: string);
    get url(): string;
    set url(value: string);
    get title(): Nullable<string>;
    set title(value: Nullable<string>);
    get icon(): Nullable<string>;
    set icon(value: Nullable<string>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
}
export declare namespace ActorDefsProfileLinkView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileLinkView;
    }
}
export declare class ActorDefsProfileView {
    constructor(did?: string, handle?: string, displayName?: Nullable<string>, description?: Nullable<string>, avatar?: Nullable<string>, associated?: Nullable<ActorDefsProfileAssociated>, indexedAt?: Nullable<string>, createdAt?: Nullable<string>, viewer?: Nullable<ActorDefsViewerState>, labels?: Nullable<KtList<LabelDefsLabel>>, verification?: Nullable<ActorDefsVerificationState>, status?: Nullable<ActorDefsStatusView>, pronouns?: Nullable<string>);
    copy(did?: string, handle?: string, displayName?: Nullable<string>, description?: Nullable<string>, avatar?: Nullable<string>, associated?: Nullable<ActorDefsProfileAssociated>, indexedAt?: Nullable<string>, createdAt?: Nullable<string>, viewer?: Nullable<ActorDefsViewerState>, labels?: Nullable<KtList<LabelDefsLabel>>, verification?: Nullable<ActorDefsVerificationState>, status?: Nullable<ActorDefsStatusView>, pronouns?: Nullable<string>): ActorDefsProfileView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    set did(value: string);
    get handle(): string;
    set handle(value: string);
    get displayName(): Nullable<string>;
    set displayName(value: Nullable<string>);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get associated(): Nullable<ActorDefsProfileAssociated>;
    set associated(value: Nullable<ActorDefsProfileAssociated>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get viewer(): Nullable<ActorDefsViewerState>;
    set viewer(value: Nullable<ActorDefsViewerState>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get verification(): Nullable<ActorDefsVerificationState>;
    set verification(value: Nullable<ActorDefsVerificationState>);
    get status(): Nullable<ActorDefsStatusView>;
    set status(value: Nullable<ActorDefsStatusView>);
    get pronouns(): Nullable<string>;
    set pronouns(value: Nullable<string>);
}
export declare namespace ActorDefsProfileView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileView;
    }
}
export declare class ActorDefsProfileViewBasic {
    constructor(did?: string, handle?: string, displayName?: Nullable<string>, avatar?: Nullable<string>, viewer?: Nullable<ActorDefsViewerState>, associated?: Nullable<ActorDefsProfileAssociated>, labels?: Nullable<KtList<LabelDefsLabel>>, createdAt?: Nullable<string>, verification?: Nullable<ActorDefsVerificationState>, status?: Nullable<ActorDefsStatusView>, pronouns?: Nullable<string>);
    copy(did?: string, handle?: string, displayName?: Nullable<string>, avatar?: Nullable<string>, viewer?: Nullable<ActorDefsViewerState>, associated?: Nullable<ActorDefsProfileAssociated>, labels?: Nullable<KtList<LabelDefsLabel>>, createdAt?: Nullable<string>, verification?: Nullable<ActorDefsVerificationState>, status?: Nullable<ActorDefsStatusView>, pronouns?: Nullable<string>): ActorDefsProfileViewBasic;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    set did(value: string);
    get handle(): string;
    set handle(value: string);
    get displayName(): Nullable<string>;
    set displayName(value: Nullable<string>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get viewer(): Nullable<ActorDefsViewerState>;
    set viewer(value: Nullable<ActorDefsViewerState>);
    get associated(): Nullable<ActorDefsProfileAssociated>;
    set associated(value: Nullable<ActorDefsProfileAssociated>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get verification(): Nullable<ActorDefsVerificationState>;
    set verification(value: Nullable<ActorDefsVerificationState>);
    get status(): Nullable<ActorDefsStatusView>;
    set status(value: Nullable<ActorDefsStatusView>);
    get pronouns(): Nullable<string>;
    set pronouns(value: Nullable<string>);
}
export declare namespace ActorDefsProfileViewBasic {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileViewBasic;
    }
}
export declare class ActorDefsProfileViewDetailed {
    constructor();
    get did(): string;
    set did(value: string);
    get handle(): string;
    set handle(value: string);
    get displayName(): Nullable<string>;
    set displayName(value: Nullable<string>);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get banner(): Nullable<string>;
    set banner(value: Nullable<string>);
    get followersCount(): Nullable<number>;
    set followersCount(value: Nullable<number>);
    get followsCount(): Nullable<number>;
    set followsCount(value: Nullable<number>);
    get postsCount(): Nullable<number>;
    set postsCount(value: Nullable<number>);
    get associated(): Nullable<ActorDefsProfileAssociated>;
    set associated(value: Nullable<ActorDefsProfileAssociated>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get viewer(): Nullable<ActorDefsViewerState>;
    set viewer(value: Nullable<ActorDefsViewerState>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get pinnedPost(): Nullable<RepoStrongRef>;
    set pinnedPost(value: Nullable<RepoStrongRef>);
    get links(): Nullable<KtList<ActorDefsProfileLinkView>>;
    set links(value: Nullable<KtList<ActorDefsProfileLinkView>>);
    get verification(): Nullable<ActorDefsVerificationState>;
    set verification(value: Nullable<ActorDefsVerificationState>);
    get status(): Nullable<ActorDefsStatusView>;
    set status(value: Nullable<ActorDefsStatusView>);
    get pronouns(): Nullable<string>;
    set pronouns(value: Nullable<string>);
    get website(): Nullable<string>;
    set website(value: Nullable<string>);
}
export declare namespace ActorDefsProfileViewDetailed {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsProfileViewDetailed;
    }
}
export declare class ActorDefsSavedFeed {
    constructor(id?: string, type?: string, value?: string, pinned?: boolean);
    copy(id?: string, type?: string, value?: string, pinned?: boolean): ActorDefsSavedFeed;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get id(): string;
    get type(): string;
    get value(): string;
    get pinned(): boolean;
}
export declare namespace ActorDefsSavedFeed {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsSavedFeed;
    }
}
export declare class ActorDefsSavedFeedsPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, pinned?: KtList<string>, saved?: KtList<string>);
    copy(type?: string, pinned?: KtList<string>, saved?: KtList<string>): ActorDefsSavedFeedsPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get pinned(): KtList<string>;
    set pinned(value: KtList<string>);
    get saved(): KtList<string>;
    set saved(value: KtList<string>);
}
export declare namespace ActorDefsSavedFeedsPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsSavedFeedsPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsSavedFeedsPrefV2 extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, items?: KtList<ActorDefsSavedFeed>);
    copy(type?: string, items?: KtList<ActorDefsSavedFeed>): ActorDefsSavedFeedsPrefV2;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get items(): KtList<ActorDefsSavedFeed>;
    set items(value: KtList<ActorDefsSavedFeed>);
}
export declare namespace ActorDefsSavedFeedsPrefV2 {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsSavedFeedsPrefV2;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsStatusView {
    constructor(uri?: Nullable<string>, cid?: Nullable<string>, status?: string, embed?: Nullable<EmbedExternalView>, labels?: Nullable<KtList<LabelDefsLabel>>, expiresAt?: Nullable<string>, isActive?: Nullable<boolean>, isDisabled?: Nullable<boolean>);
    copy(uri?: Nullable<string>, cid?: Nullable<string>, status?: string, embed?: Nullable<EmbedExternalView>, labels?: Nullable<KtList<LabelDefsLabel>>, expiresAt?: Nullable<string>, isActive?: Nullable<boolean>, isDisabled?: Nullable<boolean>): ActorDefsStatusView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get status(): string;
    set status(value: string);
    get embed(): Nullable<EmbedExternalView>;
    set embed(value: Nullable<EmbedExternalView>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get expiresAt(): Nullable<string>;
    set expiresAt(value: Nullable<string>);
    get isActive(): Nullable<boolean>;
    set isActive(value: Nullable<boolean>);
    get isDisabled(): Nullable<boolean>;
    set isDisabled(value: Nullable<boolean>);
}
export declare namespace ActorDefsStatusView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsStatusView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get STATUS_LIVE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsThreadViewPref extends ActorDefsPreferencesUnion.$metadata$.constructor {
    constructor(type?: string, sort?: Nullable<string>, prioritizeFollowedUsers?: Nullable<boolean>);
    copy(type?: string, sort?: Nullable<string>, prioritizeFollowedUsers?: Nullable<boolean>): ActorDefsThreadViewPref;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get sort(): Nullable<string>;
    set sort(value: Nullable<string>);
    get prioritizeFollowedUsers(): Nullable<boolean>;
    set prioritizeFollowedUsers(value: Nullable<boolean>);
}
export declare namespace ActorDefsThreadViewPref {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsThreadViewPref;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsVerificationState {
    constructor(verifications: KtList<ActorDefsVerificationView>, verifiedStatus: string, trustedVerifierStatus: string);
    copy(verifications?: KtList<ActorDefsVerificationView>, verifiedStatus?: string, trustedVerifierStatus?: string): ActorDefsVerificationState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get verifications(): KtList<ActorDefsVerificationView>;
    get verifiedStatus(): string;
    get trustedVerifierStatus(): string;
}
export declare namespace ActorDefsVerificationState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsVerificationState;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get STATUS_VALID(): string;
                get STATUS_INVALID(): string;
                get STATUS_NONE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorDefsVerificationView {
    constructor(issuer: string, uri: string, isValid: boolean, createdAt: string);
    copy(issuer?: string, uri?: string, isValid?: boolean, createdAt?: string): ActorDefsVerificationView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get issuer(): string;
    get uri(): string;
    get isValid(): boolean;
    get createdAt(): string;
}
export declare namespace ActorDefsVerificationView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsVerificationView;
    }
}
export declare class ActorDefsViewerState {
    constructor(muted?: Nullable<boolean>, mutedOnlyReposts?: Nullable<boolean>, mutedOnlyQuoteposts?: Nullable<boolean>, blockedBy?: Nullable<boolean>, blocking?: Nullable<string>, following?: Nullable<string>, followedBy?: Nullable<string>, knownFollowers?: Nullable<ActorDefsKnownFollowers>);
    copy(muted?: Nullable<boolean>, mutedOnlyReposts?: Nullable<boolean>, mutedOnlyQuoteposts?: Nullable<boolean>, blockedBy?: Nullable<boolean>, blocking?: Nullable<string>, following?: Nullable<string>, followedBy?: Nullable<string>, knownFollowers?: Nullable<ActorDefsKnownFollowers>): ActorDefsViewerState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get muted(): Nullable<boolean>;
    set muted(value: Nullable<boolean>);
    get mutedOnlyReposts(): Nullable<boolean>;
    set mutedOnlyReposts(value: Nullable<boolean>);
    get mutedOnlyQuoteposts(): Nullable<boolean>;
    set mutedOnlyQuoteposts(value: Nullable<boolean>);
    get blockedBy(): Nullable<boolean>;
    set blockedBy(value: Nullable<boolean>);
    get blocking(): Nullable<string>;
    set blocking(value: Nullable<string>);
    get following(): Nullable<string>;
    set following(value: Nullable<string>);
    get followedBy(): Nullable<string>;
    set followedBy(value: Nullable<string>);
    get knownFollowers(): Nullable<ActorDefsKnownFollowers>;
}
export declare namespace ActorDefsViewerState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorDefsViewerState;
    }
}
export declare class ActorLink extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, url?: Nullable<string>, title?: Nullable<string>, icon?: Nullable<Blob>, createdAt?: Nullable<string>, labels?: Nullable<LabelDefsSelfLabels>);
    copy(type?: string, url?: Nullable<string>, title?: Nullable<string>, icon?: Nullable<Blob>, createdAt?: Nullable<string>, labels?: Nullable<LabelDefsSelfLabels>): ActorLink;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get url(): Nullable<string>;
    set url(value: Nullable<string>);
    get title(): Nullable<string>;
    set title(value: Nullable<string>);
    get icon(): Nullable<Blob>;
    set icon(value: Nullable<Blob>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get labels(): Nullable<LabelDefsSelfLabels>;
    set labels(value: Nullable<LabelDefsSelfLabels>);
}
export declare namespace ActorLink {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorLink;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorProfile extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, displayName?: Nullable<string>, description?: Nullable<string>, avatar?: Nullable<Blob>, banner?: Nullable<Blob>, pinnedPost?: Nullable<RepoStrongRef>, pronouns?: Nullable<string>, website?: Nullable<string>, links?: Nullable<KtList<RepoStrongRef>>);
    copy(type?: string, displayName?: Nullable<string>, description?: Nullable<string>, avatar?: Nullable<Blob>, banner?: Nullable<Blob>, pinnedPost?: Nullable<RepoStrongRef>, pronouns?: Nullable<string>, website?: Nullable<string>, links?: Nullable<KtList<RepoStrongRef>>): ActorProfile;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get displayName(): Nullable<string>;
    set displayName(value: Nullable<string>);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get avatar(): Nullable<Blob>;
    set avatar(value: Nullable<Blob>);
    get banner(): Nullable<Blob>;
    set banner(value: Nullable<Blob>);
    get pinnedPost(): Nullable<RepoStrongRef>;
    set pinnedPost(value: Nullable<RepoStrongRef>);
    get pronouns(): Nullable<string>;
    set pronouns(value: Nullable<string>);
    get website(): Nullable<string>;
    set website(value: Nullable<string>);
    get links(): Nullable<KtList<RepoStrongRef>>;
    set links(value: Nullable<KtList<RepoStrongRef>>);
}
export declare namespace ActorProfile {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorProfile;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ActorGetPreferencesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider): ActorGetPreferencesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ActorGetPreferencesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorGetPreferencesRequest;
    }
}
export declare class ActorGetPreferencesResponse {
    constructor(preferences?: KtList<ActorDefsPreferencesUnion>);
    copy(preferences?: KtList<ActorDefsPreferencesUnion>): ActorGetPreferencesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get preferences(): KtList<ActorDefsPreferencesUnion>;
    set preferences(value: KtList<ActorDefsPreferencesUnion>);
}
export declare namespace ActorGetPreferencesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorGetPreferencesResponse;
    }
}
export declare class ActorGetProfileRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>): ActorGetProfileRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ActorGetProfileRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorGetProfileRequest;
    }
}
export declare class ActorGetProfileResponse extends ActorDefsProfileViewDetailed.$metadata$.constructor {
    constructor();
}
export declare namespace ActorGetProfileResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorGetProfileResponse;
    }
}
export declare class ActorGetProfilesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actors?: Nullable<KtList<string>>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actors?: Nullable<KtList<string>>): ActorGetProfilesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actors(): Nullable<KtList<string>>;
    set actors(value: Nullable<KtList<string>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ActorGetProfilesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorGetProfilesRequest;
    }
}
export declare class ActorGetProfilesResponse {
    constructor(profiles?: KtList<ActorDefsProfileViewDetailed>);
    copy(profiles?: KtList<ActorDefsProfileViewDetailed>): ActorGetProfilesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get profiles(): KtList<ActorDefsProfileViewDetailed>;
    set profiles(value: KtList<ActorDefsProfileViewDetailed>);
}
export declare namespace ActorGetProfilesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorGetProfilesResponse;
    }
}
export declare class ActorPutPreferencesRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, preferences: KtList<any/* JsonElement */>);
    toJson(): string;
    copy(auth?: AuthProvider, preferences?: KtList<any/* JsonElement */>): ActorPutPreferencesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get preferences(): KtList<any/* JsonElement */>;
}
export declare namespace ActorPutPreferencesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorPutPreferencesRequest;
    }
}
export declare class ActorSearchActorsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, term?: Nullable<string>, q?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, term?: Nullable<string>, q?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): ActorSearchActorsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get term(): Nullable<string>;
    set term(value: Nullable<string>);
    get q(): Nullable<string>;
    set q(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ActorSearchActorsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorSearchActorsRequest;
    }
}
export declare class ActorSearchActorsResponse {
    constructor(cursor?: Nullable<string>, actors?: KtList<ActorDefsProfileView>);
    copy(cursor?: Nullable<string>, actors?: KtList<ActorDefsProfileView>): ActorSearchActorsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get actors(): KtList<ActorDefsProfileView>;
    set actors(value: KtList<ActorDefsProfileView>);
}
export declare namespace ActorSearchActorsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorSearchActorsResponse;
    }
}
export declare class ActorSearchActorsTypeaheadRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, term?: Nullable<string>, q?: Nullable<string>, limit?: Nullable<number>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, term?: Nullable<string>, q?: Nullable<string>, limit?: Nullable<number>): ActorSearchActorsTypeaheadRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get term(): Nullable<string>;
    set term(value: Nullable<string>);
    get q(): Nullable<string>;
    set q(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ActorSearchActorsTypeaheadRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorSearchActorsTypeaheadRequest;
    }
}
export declare class ActorSearchActorsTypeaheadResponse {
    constructor(actors?: KtList<ActorDefsProfileView>);
    copy(actors?: KtList<ActorDefsProfileView>): ActorSearchActorsTypeaheadResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get actors(): KtList<ActorDefsProfileView>;
    set actors(value: KtList<ActorDefsProfileView>);
}
export declare namespace ActorSearchActorsTypeaheadResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorSearchActorsTypeaheadResponse;
    }
}
export declare class ActorUpdateProfileRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, displayName?: Nullable<string>, description?: Nullable<string>, avatar?: Nullable<Blob>, banner?: Nullable<Blob>, clearBanner?: boolean, pinnedPost?: Nullable<RepoStrongRef>, clearPinnedPost?: boolean, pronouns?: Nullable<string>, links?: Nullable<KtList<RepoStrongRef>>);
    copy(auth?: AuthProvider, displayName?: Nullable<string>, description?: Nullable<string>, avatar?: Nullable<Blob>, banner?: Nullable<Blob>, clearBanner?: boolean, pinnedPost?: Nullable<RepoStrongRef>, clearPinnedPost?: boolean, pronouns?: Nullable<string>, links?: Nullable<KtList<RepoStrongRef>>): ActorUpdateProfileRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get displayName(): Nullable<string>;
    get description(): Nullable<string>;
    get avatar(): Nullable<Blob>;
    get banner(): Nullable<Blob>;
    get clearBanner(): boolean;
    get pinnedPost(): Nullable<RepoStrongRef>;
    get clearPinnedPost(): boolean;
    get pronouns(): Nullable<string>;
    get links(): Nullable<KtList<RepoStrongRef>>;
}
export declare namespace ActorUpdateProfileRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorUpdateProfileRequest;
    }
}
export declare class ActorUpdateProfileResponse extends RepoPutRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace ActorUpdateProfileResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ActorUpdateProfileResponse;
    }
}
export declare class LabelerPolicies {
    constructor(labelValues?: KtList<string>, labelValueDefinitions?: KtList<LabelDefsLabelValueDefinition>);
    copy(labelValues?: KtList<string>, labelValueDefinitions?: KtList<LabelDefsLabelValueDefinition>): LabelerPolicies;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get labelValues(): KtList<string>;
    set labelValues(value: KtList<string>);
    get labelValueDefinitions(): KtList<LabelDefsLabelValueDefinition>;
    set labelValueDefinitions(value: KtList<LabelDefsLabelValueDefinition>);
}
export declare namespace LabelerPolicies {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerPolicies;
    }
}
export declare class LabelerView extends LabelerViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, likeCount?: Nullable<number>, viewer?: Nullable<LabelerViewerState>, indexedAt?: Nullable<string>, labels?: Nullable<KtList<LabelDefsLabel>>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, likeCount?: Nullable<number>, viewer?: Nullable<LabelerViewerState>, indexedAt?: Nullable<string>, labels?: Nullable<KtList<LabelDefsLabel>>): LabelerView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get creator(): Nullable<ActorDefsProfileView>;
    set creator(value: Nullable<ActorDefsProfileView>);
    get likeCount(): Nullable<number>;
    set likeCount(value: Nullable<number>);
    get viewer(): Nullable<LabelerViewerState>;
    set viewer(value: Nullable<LabelerViewerState>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
}
export declare namespace LabelerView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class LabelerViewDetailed extends LabelerViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, policies?: Nullable<LabelerPolicies>, likeCount?: Nullable<number>, viewer?: Nullable<LabelerViewerState>, indexedAt?: Nullable<string>, labels?: Nullable<KtList<LabelDefsLabel>>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, policies?: Nullable<LabelerPolicies>, likeCount?: Nullable<number>, viewer?: Nullable<LabelerViewerState>, indexedAt?: Nullable<string>, labels?: Nullable<KtList<LabelDefsLabel>>): LabelerViewDetailed;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get creator(): Nullable<ActorDefsProfileView>;
    set creator(value: Nullable<ActorDefsProfileView>);
    get policies(): Nullable<LabelerPolicies>;
    set policies(value: Nullable<LabelerPolicies>);
    get likeCount(): Nullable<number>;
    set likeCount(value: Nullable<number>);
    get viewer(): Nullable<LabelerViewerState>;
    set viewer(value: Nullable<LabelerViewerState>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
}
export declare namespace LabelerViewDetailed {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerViewDetailed;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class LabelerViewUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asLabelerView(): Nullable<LabelerView>;
    get asLabelerViewDetailed(): Nullable<LabelerViewDetailed>;
}
export declare namespace LabelerViewUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerViewUnion;
    }
}
export declare class LabelerViewerState {
    constructor(like?: Nullable<string>);
    copy(like?: Nullable<string>): LabelerViewerState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get like(): Nullable<string>;
    set like(value: Nullable<string>);
}
export declare namespace LabelerViewerState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerViewerState;
    }
}
export declare abstract class ModerationReasonType {
    static readonly getInstance: () => typeof ModerationReasonType.$metadata$.type;
    private constructor();
}
export declare namespace ModerationReasonType {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        abstract class type extends KtSingleton<constructor>() {
            private constructor();
        }
        abstract class constructor {
            get SPAM(): string;
            get VIOLATION(): string;
            get MISLEADING(): string;
            get SEXUAL(): string;
            get RUDE(): string;
            get OTHER(): string;
            get APPEAL(): string;
            private constructor();
        }
    }
}
export declare class ModerationReport {
    constructor();
    get id(): Nullable<number>;
    get reasonType(): Nullable<string>;
    get reason(): Nullable<string>;
    get subject(): Nullable<ModerationSubjectUnion>;
    get reportedBy(): Nullable<string>;
    get createdAt(): Nullable<string>;
}
export declare namespace ModerationReport {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ModerationReport;
    }
}
export declare abstract class ModerationSubjectUnion {
    constructor();
    abstract get type(): string;
    get asRef(): Nullable<RepoRef>;
    get asStrongRef(): Nullable<RepoStrongRef>;
}
export declare namespace ModerationSubjectUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ModerationSubjectUnion;
    }
}
export declare class LabelDefsLabel {
    constructor(src?: Nullable<string>, uri?: Nullable<string>, cid?: Nullable<string>, val?: Nullable<string>, neg?: Nullable<boolean>, cts?: Nullable<string>);
    copy(src?: Nullable<string>, uri?: Nullable<string>, cid?: Nullable<string>, val?: Nullable<string>, neg?: Nullable<boolean>, cts?: Nullable<string>): LabelDefsLabel;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get src(): Nullable<string>;
    set src(value: Nullable<string>);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get val(): Nullable<string>;
    set val(value: Nullable<string>);
    get neg(): Nullable<boolean>;
    set neg(value: Nullable<boolean>);
    get cts(): Nullable<string>;
    set cts(value: Nullable<string>);
}
export declare namespace LabelDefsLabel {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelDefsLabel;
    }
}
export declare class LabelDefsLabelValueDefinition {
    constructor(identifier?: string, severity?: string, blurs?: string, defaultSetting?: string, adultOnly?: boolean, locales?: KtList<LabelDefsLabelValueDefinitionStrings>);
    copy(identifier?: string, severity?: string, blurs?: string, defaultSetting?: string, adultOnly?: boolean, locales?: KtList<LabelDefsLabelValueDefinitionStrings>): LabelDefsLabelValueDefinition;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get identifier(): string;
    set identifier(value: string);
    get severity(): string;
    set severity(value: string);
    get blurs(): string;
    set blurs(value: string);
    get defaultSetting(): string;
    set defaultSetting(value: string);
    get adultOnly(): boolean;
    set adultOnly(value: boolean);
    get locales(): KtList<LabelDefsLabelValueDefinitionStrings>;
    set locales(value: KtList<LabelDefsLabelValueDefinitionStrings>);
}
export declare namespace LabelDefsLabelValueDefinition {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelDefsLabelValueDefinition;
    }
}
export declare class LabelDefsLabelValueDefinitionStrings {
    constructor(lang?: string, name?: string, description?: string);
    copy(lang?: string, name?: string, description?: string): LabelDefsLabelValueDefinitionStrings;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get lang(): string;
    set lang(value: string);
    get name(): string;
    set name(value: string);
    get description(): string;
    set description(value: string);
}
export declare namespace LabelDefsLabelValueDefinitionStrings {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelDefsLabelValueDefinitionStrings;
    }
}
export declare class LabelDefsSelfLabel {
    constructor(val?: string);
    copy(val?: string): LabelDefsSelfLabel;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get val(): string;
    set val(value: string);
}
export declare namespace LabelDefsSelfLabel {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelDefsSelfLabel;
    }
}
export declare class LabelDefsSelfLabels {
    constructor(type?: string, values?: KtList<LabelDefsSelfLabel>);
    copy(type?: string, values?: KtList<LabelDefsSelfLabel>): LabelDefsSelfLabels;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get values(): KtList<LabelDefsSelfLabel>;
    set values(value: KtList<LabelDefsSelfLabel>);
}
export declare namespace LabelDefsSelfLabels {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelDefsSelfLabels;
    }
}
export declare class ModerationCreateReportRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(reasonType: string, reason: Nullable<string> | undefined, subject: ModerationSubjectUnion, auth: AuthProvider);
    toMap(): KtMap<string, any>;
    copy(reasonType?: string, reason?: Nullable<string>, subject?: ModerationSubjectUnion, auth?: AuthProvider): ModerationCreateReportRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get reasonType(): string;
    get reason(): Nullable<string>;
    get subject(): ModerationSubjectUnion;
    get auth(): AuthProvider;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace ModerationCreateReportRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ModerationCreateReportRequest;
    }
}
export declare class ModerationCreateReportResponse extends ModerationReport.$metadata$.constructor {
    constructor();
}
export declare namespace ModerationCreateReportResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ModerationCreateReportResponse;
    }
}
export declare class EmbedDefsAspectRatio {
    constructor(width?: number, height?: number);
    copy(width?: number, height?: number): EmbedDefsAspectRatio;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get width(): number;
    set width(value: number);
    get height(): number;
    set height(value: number);
}
export declare namespace EmbedDefsAspectRatio {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedDefsAspectRatio;
    }
}
export declare class EmbedExternal extends EmbedUnion.$metadata$.constructor {
    constructor(type?: string, external?: Nullable<EmbedExternalExternal>);
    copy(type?: string, external?: Nullable<EmbedExternalExternal>): EmbedExternal;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get external(): Nullable<EmbedExternalExternal>;
    set external(value: Nullable<EmbedExternalExternal>);
}
export declare namespace EmbedExternal {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternal;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedExternalColorRGB {
    constructor(r?: number, g?: number, b?: number);
    copy(r?: number, g?: number, b?: number): EmbedExternalColorRGB;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get r(): number;
    set r(value: number);
    get g(): number;
    set g(value: number);
    get b(): number;
    set b(value: number);
}
export declare namespace EmbedExternalColorRGB {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternalColorRGB;
    }
}
export declare class EmbedExternalExternal {
    constructor(uri?: string, title?: string, description?: string, thumb?: Nullable<Blob>, associatedRefs?: Nullable<KtList<RepoStrongRef>>);
    copy(uri?: string, title?: string, description?: string, thumb?: Nullable<Blob>, associatedRefs?: Nullable<KtList<RepoStrongRef>>): EmbedExternalExternal;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get title(): string;
    set title(value: string);
    get description(): string;
    set description(value: string);
    get thumb(): Nullable<Blob>;
    set thumb(value: Nullable<Blob>);
    get associatedRefs(): Nullable<KtList<RepoStrongRef>>;
    set associatedRefs(value: Nullable<KtList<RepoStrongRef>>);
}
export declare namespace EmbedExternalExternal {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternalExternal;
    }
}
export declare class EmbedExternalView extends EmbedViewUnion.$metadata$.constructor {
    constructor(type?: string, external?: Nullable<EmbedExternalViewExternal>);
    copy(type?: string, external?: Nullable<EmbedExternalViewExternal>): EmbedExternalView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get external(): Nullable<EmbedExternalViewExternal>;
    set external(value: Nullable<EmbedExternalViewExternal>);
}
export declare namespace EmbedExternalView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternalView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedExternalViewExternal {
    constructor(uri?: string, title?: string, description?: string, thumb?: Nullable<string>, createdAt?: Nullable<string>, updatedAt?: Nullable<string>, readingTime?: Nullable<number>, labels?: Nullable<KtList<LabelDefsLabel>>, source?: Nullable<EmbedExternalViewExternalSource>, associatedRefs?: Nullable<KtList<RepoStrongRef>>, associatedProfiles?: Nullable<KtList<ActorDefsProfileViewBasic>>);
    copy(uri?: string, title?: string, description?: string, thumb?: Nullable<string>, createdAt?: Nullable<string>, updatedAt?: Nullable<string>, readingTime?: Nullable<number>, labels?: Nullable<KtList<LabelDefsLabel>>, source?: Nullable<EmbedExternalViewExternalSource>, associatedRefs?: Nullable<KtList<RepoStrongRef>>, associatedProfiles?: Nullable<KtList<ActorDefsProfileViewBasic>>): EmbedExternalViewExternal;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get title(): string;
    set title(value: string);
    get description(): string;
    set description(value: string);
    get thumb(): Nullable<string>;
    set thumb(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get updatedAt(): Nullable<string>;
    set updatedAt(value: Nullable<string>);
    get readingTime(): Nullable<number>;
    set readingTime(value: Nullable<number>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get source(): Nullable<EmbedExternalViewExternalSource>;
    set source(value: Nullable<EmbedExternalViewExternalSource>);
    get associatedRefs(): Nullable<KtList<RepoStrongRef>>;
    set associatedRefs(value: Nullable<KtList<RepoStrongRef>>);
    get associatedProfiles(): Nullable<KtList<ActorDefsProfileViewBasic>>;
    set associatedProfiles(value: Nullable<KtList<ActorDefsProfileViewBasic>>);
}
export declare namespace EmbedExternalViewExternal {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternalViewExternal;
    }
}
export declare class EmbedExternalViewExternalSource {
    constructor(uri?: string, icon?: Nullable<string>, title?: string, description?: Nullable<string>, theme?: Nullable<EmbedExternalViewExternalSourceTheme>);
    copy(uri?: string, icon?: Nullable<string>, title?: string, description?: Nullable<string>, theme?: Nullable<EmbedExternalViewExternalSourceTheme>): EmbedExternalViewExternalSource;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get icon(): Nullable<string>;
    set icon(value: Nullable<string>);
    get title(): string;
    set title(value: string);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get theme(): Nullable<EmbedExternalViewExternalSourceTheme>;
    set theme(value: Nullable<EmbedExternalViewExternalSourceTheme>);
}
export declare namespace EmbedExternalViewExternalSource {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternalViewExternalSource;
    }
}
export declare class EmbedExternalViewExternalSourceTheme {
    constructor(backgroundRGB?: Nullable<EmbedExternalColorRGB>, foregroundRGB?: Nullable<EmbedExternalColorRGB>, accentRGB?: Nullable<EmbedExternalColorRGB>, accentForegroundRGB?: Nullable<EmbedExternalColorRGB>);
    copy(backgroundRGB?: Nullable<EmbedExternalColorRGB>, foregroundRGB?: Nullable<EmbedExternalColorRGB>, accentRGB?: Nullable<EmbedExternalColorRGB>, accentForegroundRGB?: Nullable<EmbedExternalColorRGB>): EmbedExternalViewExternalSourceTheme;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get backgroundRGB(): Nullable<EmbedExternalColorRGB>;
    set backgroundRGB(value: Nullable<EmbedExternalColorRGB>);
    get foregroundRGB(): Nullable<EmbedExternalColorRGB>;
    set foregroundRGB(value: Nullable<EmbedExternalColorRGB>);
    get accentRGB(): Nullable<EmbedExternalColorRGB>;
    set accentRGB(value: Nullable<EmbedExternalColorRGB>);
    get accentForegroundRGB(): Nullable<EmbedExternalColorRGB>;
    set accentForegroundRGB(value: Nullable<EmbedExternalColorRGB>);
}
export declare namespace EmbedExternalViewExternalSourceTheme {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedExternalViewExternalSourceTheme;
    }
}
export declare class EmbedGallery extends EmbedUnion.$metadata$.constructor {
    constructor(type?: string, items?: Nullable<KtList<EmbedGalleryImage>>);
    copy(type?: string, items?: Nullable<KtList<EmbedGalleryImage>>): EmbedGallery;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get items(): Nullable<KtList<EmbedGalleryImage>>;
    set items(value: Nullable<KtList<EmbedGalleryImage>>);
}
export declare namespace EmbedGallery {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedGallery;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedGalleryImage {
    constructor(type?: string, image?: Nullable<Blob>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>);
    copy(type?: string, image?: Nullable<Blob>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>): EmbedGalleryImage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get image(): Nullable<Blob>;
    set image(value: Nullable<Blob>);
    get alt(): Nullable<string>;
    set alt(value: Nullable<string>);
    get aspectRatio(): Nullable<EmbedDefsAspectRatio>;
    set aspectRatio(value: Nullable<EmbedDefsAspectRatio>);
}
export declare namespace EmbedGalleryImage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedGalleryImage;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedGalleryView extends EmbedViewUnion.$metadata$.constructor {
    constructor(type?: string, items?: Nullable<KtList<EmbedGalleryViewImage>>);
    copy(type?: string, items?: Nullable<KtList<EmbedGalleryViewImage>>): EmbedGalleryView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get items(): Nullable<KtList<EmbedGalleryViewImage>>;
    set items(value: Nullable<KtList<EmbedGalleryViewImage>>);
}
export declare namespace EmbedGalleryView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedGalleryView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedGalleryViewImage {
    constructor(type?: string, thumbnail?: Nullable<string>, fullsize?: Nullable<string>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>);
    copy(type?: string, thumbnail?: Nullable<string>, fullsize?: Nullable<string>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>): EmbedGalleryViewImage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get thumbnail(): Nullable<string>;
    get fullsize(): Nullable<string>;
    get alt(): Nullable<string>;
    get aspectRatio(): Nullable<EmbedDefsAspectRatio>;
}
export declare namespace EmbedGalleryViewImage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedGalleryViewImage;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedImages extends EmbedUnion.$metadata$.constructor {
    constructor(type?: string, images?: Nullable<KtList<EmbedImagesImage>>);
    copy(type?: string, images?: Nullable<KtList<EmbedImagesImage>>): EmbedImages;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get images(): Nullable<KtList<EmbedImagesImage>>;
    set images(value: Nullable<KtList<EmbedImagesImage>>);
}
export declare namespace EmbedImages {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedImages;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedImagesImage {
    constructor(image?: Nullable<Blob>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>);
    copy(image?: Nullable<Blob>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>): EmbedImagesImage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get image(): Nullable<Blob>;
    set image(value: Nullable<Blob>);
    get alt(): Nullable<string>;
    set alt(value: Nullable<string>);
    get aspectRatio(): Nullable<EmbedDefsAspectRatio>;
    set aspectRatio(value: Nullable<EmbedDefsAspectRatio>);
}
export declare namespace EmbedImagesImage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedImagesImage;
    }
}
export declare class EmbedImagesView extends EmbedViewUnion.$metadata$.constructor {
    constructor(type?: string, images?: Nullable<KtList<EmbedImagesViewImage>>);
    copy(type?: string, images?: Nullable<KtList<EmbedImagesViewImage>>): EmbedImagesView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get images(): Nullable<KtList<EmbedImagesViewImage>>;
    set images(value: Nullable<KtList<EmbedImagesViewImage>>);
}
export declare namespace EmbedImagesView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedImagesView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedImagesViewImage {
    constructor(thumb?: Nullable<string>, fullsize?: Nullable<string>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>);
    copy(thumb?: Nullable<string>, fullsize?: Nullable<string>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>): EmbedImagesViewImage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get thumb(): Nullable<string>;
    get fullsize(): Nullable<string>;
    get alt(): Nullable<string>;
    get aspectRatio(): Nullable<EmbedDefsAspectRatio>;
}
export declare namespace EmbedImagesViewImage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedImagesViewImage;
    }
}
export declare class EmbedRecord extends EmbedUnion.$metadata$.constructor {
    constructor(type?: string, record?: Nullable<RepoStrongRef>);
    copy(type?: string, record?: Nullable<RepoStrongRef>): EmbedRecord;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get record(): Nullable<RepoStrongRef>;
    set record(value: Nullable<RepoStrongRef>);
}
export declare namespace EmbedRecord {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecord;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedRecordView extends EmbedViewUnion.$metadata$.constructor {
    constructor(type?: string, record?: Nullable<EmbedRecordViewUnion>);
    copy(type?: string, record?: Nullable<EmbedRecordViewUnion>): EmbedRecordView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get record(): Nullable<EmbedRecordViewUnion>;
    set record(value: Nullable<EmbedRecordViewUnion>);
}
export declare namespace EmbedRecordView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedRecordViewBlocked extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>);
    copy(type?: string, uri?: Nullable<string>): EmbedRecordViewBlocked;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
}
export declare namespace EmbedRecordViewBlocked {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordViewBlocked;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedRecordViewDetached extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>, detached?: boolean);
    copy(type?: string, uri?: Nullable<string>, detached?: boolean): EmbedRecordViewDetached;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get detached(): boolean;
    set detached(value: boolean);
}
export declare namespace EmbedRecordViewDetached {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordViewDetached;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedRecordViewNotFound extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>);
    copy(type?: string, uri?: Nullable<string>): EmbedRecordViewNotFound;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
}
export declare namespace EmbedRecordViewNotFound {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordViewNotFound;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedRecordViewRecord extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, author?: Nullable<ActorDefsProfileViewBasic>, value?: Nullable<RecordUnion>, labels?: Nullable<KtList<LabelDefsLabel>>, replyCount?: Nullable<number>, repostCount?: Nullable<number>, likeCount?: Nullable<number>, bookmarkCount?: Nullable<number>, quoteCount?: Nullable<number>, embeds?: Nullable<KtList<EmbedViewUnion>>, indexedAt?: Nullable<string>, editedAt?: Nullable<string>, opThreadPostIndex?: Nullable<number>, opThreadPostCount?: Nullable<number>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, author?: Nullable<ActorDefsProfileViewBasic>, value?: Nullable<RecordUnion>, labels?: Nullable<KtList<LabelDefsLabel>>, replyCount?: Nullable<number>, repostCount?: Nullable<number>, likeCount?: Nullable<number>, bookmarkCount?: Nullable<number>, quoteCount?: Nullable<number>, embeds?: Nullable<KtList<EmbedViewUnion>>, indexedAt?: Nullable<string>, editedAt?: Nullable<string>, opThreadPostIndex?: Nullable<number>, opThreadPostCount?: Nullable<number>): EmbedRecordViewRecord;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get author(): Nullable<ActorDefsProfileViewBasic>;
    set author(value: Nullable<ActorDefsProfileViewBasic>);
    get value(): Nullable<RecordUnion>;
    set value(value: Nullable<RecordUnion>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get replyCount(): Nullable<number>;
    set replyCount(value: Nullable<number>);
    get repostCount(): Nullable<number>;
    set repostCount(value: Nullable<number>);
    get likeCount(): Nullable<number>;
    set likeCount(value: Nullable<number>);
    get bookmarkCount(): Nullable<number>;
    set bookmarkCount(value: Nullable<number>);
    get quoteCount(): Nullable<number>;
    set quoteCount(value: Nullable<number>);
    get embeds(): Nullable<KtList<EmbedViewUnion>>;
    set embeds(value: Nullable<KtList<EmbedViewUnion>>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get editedAt(): Nullable<string>;
    set editedAt(value: Nullable<string>);
    get opThreadPostIndex(): Nullable<number>;
    set opThreadPostIndex(value: Nullable<number>);
    get opThreadPostCount(): Nullable<number>;
    set opThreadPostCount(value: Nullable<number>);
}
export declare namespace EmbedRecordViewRecord {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordViewRecord;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class EmbedRecordViewUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asRecord(): Nullable<EmbedRecordViewRecord>;
    get asNotFound(): Nullable<EmbedRecordViewNotFound>;
    get asBlocked(): Nullable<EmbedRecordViewBlocked>;
    get asDetached(): Nullable<EmbedRecordViewDetached>;
    get asGeneratorView(): Nullable<FeedDefsGeneratorView>;
    get asListView(): Nullable<GraphDefsListView>;
    get asStarterPackView(): Nullable<GraphDefsStarterPackViewBasic>;
}
export declare namespace EmbedRecordViewUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordViewUnion;
    }
}
export declare class EmbedRecordWithMedia extends EmbedUnion.$metadata$.constructor {
    constructor(type?: string, record?: Nullable<EmbedRecord>, media?: Nullable<EmbedUnion>);
    copy(type?: string, record?: Nullable<EmbedRecord>, media?: Nullable<EmbedUnion>): EmbedRecordWithMedia;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get record(): Nullable<EmbedRecord>;
    set record(value: Nullable<EmbedRecord>);
    get media(): Nullable<EmbedUnion>;
    set media(value: Nullable<EmbedUnion>);
}
export declare namespace EmbedRecordWithMedia {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordWithMedia;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedRecordWithMediaView extends EmbedViewUnion.$metadata$.constructor {
    constructor(type?: string, record?: Nullable<EmbedRecordView>, media?: Nullable<EmbedViewUnion>);
    copy(type?: string, record?: Nullable<EmbedRecordView>, media?: Nullable<EmbedViewUnion>): EmbedRecordWithMediaView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get record(): Nullable<EmbedRecordView>;
    set record(value: Nullable<EmbedRecordView>);
    get media(): Nullable<EmbedViewUnion>;
    set media(value: Nullable<EmbedViewUnion>);
}
export declare namespace EmbedRecordWithMediaView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedRecordWithMediaView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class EmbedUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asExternal(): Nullable<EmbedExternal>;
    get asImages(): Nullable<EmbedImages>;
    get asGallery(): Nullable<EmbedGallery>;
    get asVideo(): Nullable<EmbedVideo>;
    get asRecord(): Nullable<EmbedRecord>;
    get asRecordWithMedia(): Nullable<EmbedRecordWithMedia>;
}
export declare namespace EmbedUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedUnion;
    }
}
export declare class EmbedVideo extends EmbedUnion.$metadata$.constructor {
    constructor(type?: string, video?: Nullable<Blob>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>, presentation?: Nullable<string>);
    copy(type?: string, video?: Nullable<Blob>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>, presentation?: Nullable<string>): EmbedVideo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get video(): Nullable<Blob>;
    set video(value: Nullable<Blob>);
    get alt(): Nullable<string>;
    set alt(value: Nullable<string>);
    get aspectRatio(): Nullable<EmbedDefsAspectRatio>;
    set aspectRatio(value: Nullable<EmbedDefsAspectRatio>);
    get presentation(): Nullable<string>;
    set presentation(value: Nullable<string>);
}
export declare namespace EmbedVideo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedVideo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class EmbedVideoView extends EmbedViewUnion.$metadata$.constructor {
    constructor(type?: string, cid?: string, playlist?: string, thumbnail?: Nullable<string>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>, presentation?: Nullable<string>);
    copy(type?: string, cid?: string, playlist?: string, thumbnail?: Nullable<string>, alt?: Nullable<string>, aspectRatio?: Nullable<EmbedDefsAspectRatio>, presentation?: Nullable<string>): EmbedVideoView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get cid(): string;
    set cid(value: string);
    get playlist(): string;
    set playlist(value: string);
    get thumbnail(): Nullable<string>;
    set thumbnail(value: Nullable<string>);
    get alt(): Nullable<string>;
    set alt(value: Nullable<string>);
    get aspectRatio(): Nullable<EmbedDefsAspectRatio>;
    set aspectRatio(value: Nullable<EmbedDefsAspectRatio>);
    get presentation(): Nullable<string>;
    set presentation(value: Nullable<string>);
}
export declare namespace EmbedVideoView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedVideoView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class EmbedViewUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asExternal(): Nullable<EmbedExternalView>;
    get asImages(): Nullable<EmbedImagesView>;
    get asGallery(): Nullable<EmbedGalleryView>;
    get asVideo(): Nullable<EmbedVideoView>;
    get asRecord(): Nullable<EmbedRecordView>;
    get asRecordWithMedia(): Nullable<EmbedRecordWithMediaView>;
}
export declare namespace EmbedViewUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => EmbedViewUnion;
    }
}
export declare class FeedDefsBlockedAuthor {
    constructor(did?: string, viewer?: Nullable<ActorDefsViewerState>);
    copy(did?: string, viewer?: Nullable<ActorDefsViewerState>): FeedDefsBlockedAuthor;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    set did(value: string);
    get viewer(): Nullable<ActorDefsViewerState>;
    set viewer(value: Nullable<ActorDefsViewerState>);
}
export declare namespace FeedDefsBlockedAuthor {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsBlockedAuthor;
    }
}
export declare interface FeedDefsBookmarkItemUnion {
    readonly type: string;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.model.app.bsky.feed.FeedDefsBookmarkItemUnion": unique symbol;
    };
}
export declare class FeedDefsBookmarkView {
    constructor(subject: RepoStrongRef, createdAt: Nullable<string> | undefined, item: FeedDefsBookmarkItemUnion);
    copy(subject?: RepoStrongRef, createdAt?: Nullable<string>, item?: FeedDefsBookmarkItemUnion): FeedDefsBookmarkView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get subject(): RepoStrongRef;
    get createdAt(): Nullable<string>;
    get item(): FeedDefsBookmarkItemUnion;
}
export declare namespace FeedDefsBookmarkView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsBookmarkView;
    }
}
export declare class FeedDefsFeedViewPost {
    constructor(post?: FeedDefsPostView, reply?: Nullable<FeedDefsReplyRef>, reason?: Nullable<FeedDefsReasonUnion>, opThreadPostIndex?: Nullable<number>, opThreadPostCount?: Nullable<number>);
    copy(post?: FeedDefsPostView, reply?: Nullable<FeedDefsReplyRef>, reason?: Nullable<FeedDefsReasonUnion>, opThreadPostIndex?: Nullable<number>, opThreadPostCount?: Nullable<number>): FeedDefsFeedViewPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get post(): FeedDefsPostView;
    set post(value: FeedDefsPostView);
    get reply(): Nullable<FeedDefsReplyRef>;
    set reply(value: Nullable<FeedDefsReplyRef>);
    get reason(): Nullable<FeedDefsReasonUnion>;
    set reason(value: Nullable<FeedDefsReasonUnion>);
    get opThreadPostIndex(): Nullable<number>;
    set opThreadPostIndex(value: Nullable<number>);
    get opThreadPostCount(): Nullable<number>;
    set opThreadPostCount(value: Nullable<number>);
}
export declare namespace FeedDefsFeedViewPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsFeedViewPost;
    }
}
export declare class FeedDefsGeneratorView extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, did?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, displayName?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<string>, likeCount?: Nullable<number>, viewer?: Nullable<FeedDefsGeneratorViewerState>, indexedAt?: Nullable<string>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, did?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, displayName?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<string>, likeCount?: Nullable<number>, viewer?: Nullable<FeedDefsGeneratorViewerState>, indexedAt?: Nullable<string>): FeedDefsGeneratorView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get did(): Nullable<string>;
    set did(value: Nullable<string>);
    get creator(): Nullable<ActorDefsProfileView>;
    set creator(value: Nullable<ActorDefsProfileView>);
    get displayName(): Nullable<string>;
    set displayName(value: Nullable<string>);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get descriptionFacets(): Nullable<KtList<RichtextFacet>>;
    set descriptionFacets(value: Nullable<KtList<RichtextFacet>>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get likeCount(): Nullable<number>;
    set likeCount(value: Nullable<number>);
    get viewer(): Nullable<FeedDefsGeneratorViewerState>;
    set viewer(value: Nullable<FeedDefsGeneratorViewerState>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
}
export declare namespace FeedDefsGeneratorView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsGeneratorView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedDefsGeneratorViewerState {
    constructor(like?: Nullable<string>);
    copy(like?: Nullable<string>): FeedDefsGeneratorViewerState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get like(): Nullable<string>;
    set like(value: Nullable<string>);
}
export declare namespace FeedDefsGeneratorViewerState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsGeneratorViewerState;
    }
}
export declare class FeedDefsNotFoundPost extends FeedDefsThreadUnion.$metadata$.constructor implements FeedDefsBookmarkItemUnion {
    constructor(type?: string, uri?: Nullable<string>, notFound?: boolean);
    copy(type?: string, uri?: Nullable<string>, notFound?: boolean): FeedDefsNotFoundPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get notFound(): boolean;
    set notFound(value: boolean);
    readonly __doNotUseOrImplementIt: FeedDefsBookmarkItemUnion["__doNotUseOrImplementIt"];
}
export declare namespace FeedDefsNotFoundPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsNotFoundPost;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedDefsPostView implements FeedDefsBookmarkItemUnion {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, author?: Nullable<ActorDefsProfileViewBasic>, record?: Nullable<RecordUnion>, embed?: Nullable<EmbedViewUnion>, replyCount?: Nullable<number>, repostCount?: Nullable<number>, likeCount?: Nullable<number>, bookmarkCount?: Nullable<number>, quoteCount?: Nullable<number>, viewCount?: Nullable<number>, indexedAt?: Nullable<string>, editedAt?: Nullable<string>, viewer?: Nullable<FeedDefsViewerState>, labels?: Nullable<KtList<LabelDefsLabel>>, threadgate?: Nullable<FeedDefsThreadgateView>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, author?: Nullable<ActorDefsProfileViewBasic>, record?: Nullable<RecordUnion>, embed?: Nullable<EmbedViewUnion>, replyCount?: Nullable<number>, repostCount?: Nullable<number>, likeCount?: Nullable<number>, bookmarkCount?: Nullable<number>, quoteCount?: Nullable<number>, viewCount?: Nullable<number>, indexedAt?: Nullable<string>, editedAt?: Nullable<string>, viewer?: Nullable<FeedDefsViewerState>, labels?: Nullable<KtList<LabelDefsLabel>>, threadgate?: Nullable<FeedDefsThreadgateView>): FeedDefsPostView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get author(): Nullable<ActorDefsProfileViewBasic>;
    set author(value: Nullable<ActorDefsProfileViewBasic>);
    get record(): Nullable<RecordUnion>;
    set record(value: Nullable<RecordUnion>);
    get embed(): Nullable<EmbedViewUnion>;
    set embed(value: Nullable<EmbedViewUnion>);
    get replyCount(): Nullable<number>;
    set replyCount(value: Nullable<number>);
    get repostCount(): Nullable<number>;
    set repostCount(value: Nullable<number>);
    get likeCount(): Nullable<number>;
    set likeCount(value: Nullable<number>);
    get bookmarkCount(): Nullable<number>;
    set bookmarkCount(value: Nullable<number>);
    get quoteCount(): Nullable<number>;
    set quoteCount(value: Nullable<number>);
    get viewCount(): Nullable<number>;
    set viewCount(value: Nullable<number>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get editedAt(): Nullable<string>;
    set editedAt(value: Nullable<string>);
    get viewer(): Nullable<FeedDefsViewerState>;
    set viewer(value: Nullable<FeedDefsViewerState>);
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    set labels(value: Nullable<KtList<LabelDefsLabel>>);
    get threadgate(): Nullable<FeedDefsThreadgateView>;
    set threadgate(value: Nullable<FeedDefsThreadgateView>);
    readonly __doNotUseOrImplementIt: FeedDefsBookmarkItemUnion["__doNotUseOrImplementIt"];
}
export declare namespace FeedDefsPostView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsPostView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedDefsReasonPin extends FeedDefsReasonUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): FeedDefsReasonPin;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace FeedDefsReasonPin {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsReasonPin;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedDefsReasonRepost extends FeedDefsReasonUnion.$metadata$.constructor {
    constructor(type?: string, by?: Nullable<ActorDefsProfileViewBasic>, uri?: Nullable<string>, cid?: Nullable<string>, indexedAt?: Nullable<string>);
    copy(type?: string, by?: Nullable<ActorDefsProfileViewBasic>, uri?: Nullable<string>, cid?: Nullable<string>, indexedAt?: Nullable<string>): FeedDefsReasonRepost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get by(): Nullable<ActorDefsProfileViewBasic>;
    set by(value: Nullable<ActorDefsProfileViewBasic>);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
}
export declare namespace FeedDefsReasonRepost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsReasonRepost;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class FeedDefsReasonUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asReasonRepost(): Nullable<FeedDefsReasonRepost>;
    get asReasonPin(): Nullable<FeedDefsReasonPin>;
}
export declare namespace FeedDefsReasonUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsReasonUnion;
    }
}
export declare class FeedDefsReplyRef {
    constructor(root?: Nullable<FeedDefsPostView>, parent?: Nullable<FeedDefsPostView>);
    copy(root?: Nullable<FeedDefsPostView>, parent?: Nullable<FeedDefsPostView>): FeedDefsReplyRef;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get root(): Nullable<FeedDefsPostView>;
    set root(value: Nullable<FeedDefsPostView>);
    get parent(): Nullable<FeedDefsPostView>;
    set parent(value: Nullable<FeedDefsPostView>);
}
export declare namespace FeedDefsReplyRef {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsReplyRef;
    }
}
export declare abstract class FeedDefsThreadUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asViewPost(): Nullable<FeedDefsThreadViewPost>;
    get asNotFoundPost(): Nullable<FeedDefsNotFoundPost>;
}
export declare namespace FeedDefsThreadUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsThreadUnion;
    }
}
export declare class FeedDefsThreadViewPost extends FeedDefsThreadUnion.$metadata$.constructor {
    constructor(type?: string, post?: Nullable<FeedDefsPostView>, parent?: Nullable<FeedDefsThreadUnion>, replies?: Nullable<KtList<FeedDefsThreadUnion>>);
    copy(type?: string, post?: Nullable<FeedDefsPostView>, parent?: Nullable<FeedDefsThreadUnion>, replies?: Nullable<KtList<FeedDefsThreadUnion>>): FeedDefsThreadViewPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get post(): Nullable<FeedDefsPostView>;
    set post(value: Nullable<FeedDefsPostView>);
    get parent(): Nullable<FeedDefsThreadUnion>;
    set parent(value: Nullable<FeedDefsThreadUnion>);
    get replies(): Nullable<KtList<FeedDefsThreadUnion>>;
    set replies(value: Nullable<KtList<FeedDefsThreadUnion>>);
}
export declare namespace FeedDefsThreadViewPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsThreadViewPost;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedDefsThreadgateView {
    constructor(uri?: Nullable<string>, cid?: Nullable<string>, record?: Nullable<FeedThreadgate>, lists?: Nullable<KtList<GraphDefsListViewBasic>>);
    copy(uri?: Nullable<string>, cid?: Nullable<string>, record?: Nullable<FeedThreadgate>, lists?: Nullable<KtList<GraphDefsListViewBasic>>): FeedDefsThreadgateView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get record(): Nullable<FeedThreadgate>;
    set record(value: Nullable<FeedThreadgate>);
    get lists(): Nullable<KtList<GraphDefsListViewBasic>>;
    set lists(value: Nullable<KtList<GraphDefsListViewBasic>>);
}
export declare namespace FeedDefsThreadgateView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsThreadgateView;
    }
}
export declare class FeedDefsViewerState {
    constructor(repost?: Nullable<string>, like?: Nullable<string>, bookmarked?: Nullable<boolean>, replyDisabled?: Nullable<boolean>, embeddingDisabled?: Nullable<boolean>, pinned?: Nullable<boolean>);
    copy(repost?: Nullable<string>, like?: Nullable<string>, bookmarked?: Nullable<boolean>, replyDisabled?: Nullable<boolean>, embeddingDisabled?: Nullable<boolean>, pinned?: Nullable<boolean>): FeedDefsViewerState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get repost(): Nullable<string>;
    set repost(value: Nullable<string>);
    get like(): Nullable<string>;
    set like(value: Nullable<string>);
    get bookmarked(): Nullable<boolean>;
    set bookmarked(value: Nullable<boolean>);
    get replyDisabled(): Nullable<boolean>;
    set replyDisabled(value: Nullable<boolean>);
    get embeddingDisabled(): Nullable<boolean>;
    set embeddingDisabled(value: Nullable<boolean>);
    get pinned(): Nullable<boolean>;
    set pinned(value: Nullable<boolean>);
}
export declare namespace FeedDefsViewerState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDefsViewerState;
    }
}
export declare class FeedGetLikesLike {
    constructor(indexedAt?: string, createdAt?: string, actor?: ActorDefsProfileView);
    copy(indexedAt?: string, createdAt?: string, actor?: ActorDefsProfileView): FeedGetLikesLike;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get indexedAt(): string;
    set indexedAt(value: string);
    get createdAt(): string;
    set createdAt(value: string);
    get actor(): ActorDefsProfileView;
    set actor(value: ActorDefsProfileView);
}
export declare namespace FeedGetLikesLike {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetLikesLike;
    }
}
export declare class FeedLike extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>);
    copy(type?: string, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>): FeedLike;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get subject(): Nullable<RepoStrongRef>;
    set subject(value: Nullable<RepoStrongRef>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get via(): Nullable<RepoStrongRef>;
}
export declare namespace FeedLike {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedLike;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedPost extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, text?: Nullable<string>, langs?: Nullable<KtList<string>>, labels?: Nullable<LabelDefsSelfLabels>, facets?: Nullable<KtList<RichtextFacet>>, reply?: Nullable<FeedPostReplyRef>, embed?: Nullable<EmbedUnion>, createdAt?: Nullable<string>, via?: Nullable<string>, skyblurPostUri?: Nullable<string>, bridgyOriginalText?: Nullable<string>, bridgyOriginalUrl?: Nullable<string>, mochottLongPost?: Nullable<RepoStrongRef>, seiranPost?: Nullable<FeedPostSeiranPost>);
    copy(type?: string, text?: Nullable<string>, langs?: Nullable<KtList<string>>, labels?: Nullable<LabelDefsSelfLabels>, facets?: Nullable<KtList<RichtextFacet>>, reply?: Nullable<FeedPostReplyRef>, embed?: Nullable<EmbedUnion>, createdAt?: Nullable<string>, via?: Nullable<string>, skyblurPostUri?: Nullable<string>, bridgyOriginalText?: Nullable<string>, bridgyOriginalUrl?: Nullable<string>, mochottLongPost?: Nullable<RepoStrongRef>, seiranPost?: Nullable<FeedPostSeiranPost>): FeedPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get text(): Nullable<string>;
    set text(value: Nullable<string>);
    get langs(): Nullable<KtList<string>>;
    set langs(value: Nullable<KtList<string>>);
    get labels(): Nullable<LabelDefsSelfLabels>;
    set labels(value: Nullable<LabelDefsSelfLabels>);
    get facets(): Nullable<KtList<RichtextFacet>>;
    set facets(value: Nullable<KtList<RichtextFacet>>);
    get reply(): Nullable<FeedPostReplyRef>;
    set reply(value: Nullable<FeedPostReplyRef>);
    get embed(): Nullable<EmbedUnion>;
    set embed(value: Nullable<EmbedUnion>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get via(): Nullable<string>;
    set via(value: Nullable<string>);
    get skyblurPostUri(): Nullable<string>;
    set skyblurPostUri(value: Nullable<string>);
    get bridgyOriginalText(): Nullable<string>;
    set bridgyOriginalText(value: Nullable<string>);
    get bridgyOriginalUrl(): Nullable<string>;
    set bridgyOriginalUrl(value: Nullable<string>);
    get mochottLongPost(): Nullable<RepoStrongRef>;
    set mochottLongPost(value: Nullable<RepoStrongRef>);
    get seiranPost(): Nullable<FeedPostSeiranPost>;
    set seiranPost(value: Nullable<FeedPostSeiranPost>);
}
export declare namespace FeedPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPost;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedPostReplyRef {
    constructor(root?: Nullable<RepoStrongRef>, parent?: Nullable<RepoStrongRef>);
    copy(root?: Nullable<RepoStrongRef>, parent?: Nullable<RepoStrongRef>): FeedPostReplyRef;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get root(): Nullable<RepoStrongRef>;
    set root(value: Nullable<RepoStrongRef>);
    get parent(): Nullable<RepoStrongRef>;
    set parent(value: Nullable<RepoStrongRef>);
}
export declare namespace FeedPostReplyRef {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostReplyRef;
    }
}
export declare class FeedPostSeiranPost {
    constructor(counterpartPostId?: Nullable<string>);
    copy(counterpartPostId?: Nullable<string>): FeedPostSeiranPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get counterpartPostId(): Nullable<string>;
    set counterpartPostId(value: Nullable<string>);
}
export declare namespace FeedPostSeiranPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostSeiranPost;
    }
}
export declare class FeedPostgate extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, createdAt?: Nullable<string>, post?: Nullable<string>, detachedEmbeddingUris?: Nullable<KtList<string>>, embeddingRules?: Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>);
    copy(type?: string, createdAt?: Nullable<string>, post?: Nullable<string>, detachedEmbeddingUris?: Nullable<KtList<string>>, embeddingRules?: Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>): FeedPostgate;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get post(): Nullable<string>;
    set post(value: Nullable<string>);
    get detachedEmbeddingUris(): Nullable<KtList<string>>;
    set detachedEmbeddingUris(value: Nullable<KtList<string>>);
    get embeddingRules(): Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>;
    set embeddingRules(value: Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>);
}
export declare namespace FeedPostgate {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostgate;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedPostgateDisableRule extends FeedPostgateEmbeddingRulesUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): FeedPostgateDisableRule;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace FeedPostgateDisableRule {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostgateDisableRule;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class FeedPostgateEmbeddingRulesUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asPostgateDisableRule(): Nullable<FeedPostgateDisableRule>;
}
export declare namespace FeedPostgateEmbeddingRulesUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostgateEmbeddingRulesUnion;
    }
}
export declare class FeedRepost extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>);
    copy(type?: string, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>): FeedRepost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get subject(): Nullable<RepoStrongRef>;
    set subject(value: Nullable<RepoStrongRef>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get via(): Nullable<RepoStrongRef>;
}
export declare namespace FeedRepost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedRepost;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedThreadgate extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, createdAt?: Nullable<string>, post?: Nullable<string>, allow?: Nullable<KtList<FeedThreadgateAllowUnion>>);
    copy(type?: string, createdAt?: Nullable<string>, post?: Nullable<string>, allow?: Nullable<KtList<FeedThreadgateAllowUnion>>): FeedThreadgate;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get post(): Nullable<string>;
    set post(value: Nullable<string>);
    get allow(): Nullable<KtList<FeedThreadgateAllowUnion>>;
    set allow(value: Nullable<KtList<FeedThreadgateAllowUnion>>);
}
export declare namespace FeedThreadgate {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgate;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class FeedThreadgateAllowUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asThreadgateMentionRule(): Nullable<FeedThreadgateMentionRule>;
    get asThreadgateFollowingRule(): Nullable<FeedThreadgateFollowingRule>;
    get asThreadgateFollowerRule(): Nullable<FeedThreadgateFollowerRule>;
    get asThreadgateListRule(): Nullable<FeedThreadgateListRule>;
}
export declare namespace FeedThreadgateAllowUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateAllowUnion;
    }
}
export declare class FeedThreadgateFollowerRule extends FeedThreadgateAllowUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): FeedThreadgateFollowerRule;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace FeedThreadgateFollowerRule {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateFollowerRule;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedThreadgateFollowingRule extends FeedThreadgateAllowUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): FeedThreadgateFollowingRule;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace FeedThreadgateFollowingRule {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateFollowingRule;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedThreadgateListRule extends FeedThreadgateAllowUnion.$metadata$.constructor {
    constructor(type?: string, list?: string);
    copy(type?: string, list?: string): FeedThreadgateListRule;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get list(): string;
    set list(value: string);
}
export declare namespace FeedThreadgateListRule {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateListRule;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class FeedThreadgateMentionRule extends FeedThreadgateAllowUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): FeedThreadgateMentionRule;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace FeedThreadgateMentionRule {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateMentionRule;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class UnspeccedDefsThreadItem {
    constructor(uri?: string, depth?: number, value?: Nullable<UnspeccedDefsThreadItemUnion>);
    copy(uri?: string, depth?: number, value?: Nullable<UnspeccedDefsThreadItemUnion>): UnspeccedDefsThreadItem;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get depth(): number;
    set depth(value: number);
    get value(): Nullable<UnspeccedDefsThreadItemUnion>;
    set value(value: Nullable<UnspeccedDefsThreadItemUnion>);
}
export declare namespace UnspeccedDefsThreadItem {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedDefsThreadItem;
    }
}
export declare class UnspeccedDefsThreadItemBlocked extends UnspeccedDefsThreadItemUnion.$metadata$.constructor {
    constructor(type?: string, author?: Nullable<FeedDefsBlockedAuthor>);
    copy(type?: string, author?: Nullable<FeedDefsBlockedAuthor>): UnspeccedDefsThreadItemBlocked;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get author(): Nullable<FeedDefsBlockedAuthor>;
    set author(value: Nullable<FeedDefsBlockedAuthor>);
}
export declare namespace UnspeccedDefsThreadItemBlocked {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedDefsThreadItemBlocked;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class UnspeccedDefsThreadItemNoUnauthenticated extends UnspeccedDefsThreadItemUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): UnspeccedDefsThreadItemNoUnauthenticated;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace UnspeccedDefsThreadItemNoUnauthenticated {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedDefsThreadItemNoUnauthenticated;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class UnspeccedDefsThreadItemNotFound extends UnspeccedDefsThreadItemUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): UnspeccedDefsThreadItemNotFound;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
}
export declare namespace UnspeccedDefsThreadItemNotFound {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedDefsThreadItemNotFound;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class UnspeccedDefsThreadItemPost extends UnspeccedDefsThreadItemUnion.$metadata$.constructor {
    constructor(type?: string, post?: Nullable<FeedDefsPostView>, moreParents?: boolean, moreReplies?: number, opThread?: boolean, opThreadPostIndex?: Nullable<number>, opThreadPostCount?: Nullable<number>, hiddenByThreadgate?: boolean, mutedByViewer?: boolean);
    copy(type?: string, post?: Nullable<FeedDefsPostView>, moreParents?: boolean, moreReplies?: number, opThread?: boolean, opThreadPostIndex?: Nullable<number>, opThreadPostCount?: Nullable<number>, hiddenByThreadgate?: boolean, mutedByViewer?: boolean): UnspeccedDefsThreadItemPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get post(): Nullable<FeedDefsPostView>;
    set post(value: Nullable<FeedDefsPostView>);
    get moreParents(): boolean;
    set moreParents(value: boolean);
    get moreReplies(): number;
    set moreReplies(value: number);
    get opThread(): boolean;
    set opThread(value: boolean);
    get opThreadPostIndex(): Nullable<number>;
    set opThreadPostIndex(value: Nullable<number>);
    get opThreadPostCount(): Nullable<number>;
    set opThreadPostCount(value: Nullable<number>);
    get hiddenByThreadgate(): boolean;
    set hiddenByThreadgate(value: boolean);
    get mutedByViewer(): boolean;
    set mutedByViewer(value: boolean);
}
export declare namespace UnspeccedDefsThreadItemPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedDefsThreadItemPost;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class UnspeccedDefsThreadItemUnion {
    constructor();
    abstract get type(): string;
    abstract set type(value: string);
    get asPost(): Nullable<UnspeccedDefsThreadItemPost>;
    get asNoUnauthenticated(): Nullable<UnspeccedDefsThreadItemNoUnauthenticated>;
    get asNotFound(): Nullable<UnspeccedDefsThreadItemNotFound>;
    get asBlocked(): Nullable<UnspeccedDefsThreadItemBlocked>;
}
export declare namespace UnspeccedDefsThreadItemUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedDefsThreadItemUnion;
    }
}
export declare class VideoGetJobStatusRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, jobId: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, jobId?: string): VideoGetJobStatusRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get jobId(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace VideoGetJobStatusRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => VideoGetJobStatusRequest;
    }
}
export declare class VideoGetJobStatusResponse {
    constructor(jobStatus: JobStatus);
    copy(jobStatus?: JobStatus): VideoGetJobStatusResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get jobStatus(): JobStatus;
    set jobStatus(value: JobStatus);
}
export declare namespace VideoGetJobStatusResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => VideoGetJobStatusResponse;
    }
}
export declare class VideoGetUploadLimitsRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider);
    copy(auth?: AuthProvider): VideoGetUploadLimitsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
}
export declare namespace VideoGetUploadLimitsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => VideoGetUploadLimitsRequest;
    }
}
export declare class VideoGetUploadLimitsResponse {
    constructor(canUpload: boolean, remainingDailyVideos?: Nullable<number>, remainingDailyBytes?: Nullable<bigint>, message?: Nullable<string>, error?: Nullable<string>);
    copy(canUpload?: boolean, remainingDailyVideos?: Nullable<number>, remainingDailyBytes?: Nullable<bigint>, message?: Nullable<string>, error?: Nullable<string>): VideoGetUploadLimitsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get canUpload(): boolean;
    get remainingDailyVideos(): Nullable<number>;
    get remainingDailyBytes(): Nullable<bigint>;
    get message(): Nullable<string>;
    get error(): Nullable<string>;
}
export declare namespace VideoGetUploadLimitsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => VideoGetUploadLimitsResponse;
    }
}
export declare class VideoUploadVideoRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, bytes: Int8Array, name?: string, contentType?: string);
    copy(auth?: AuthProvider, bytes?: Int8Array, name?: string, contentType?: string): VideoUploadVideoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get bytes(): Int8Array;
    set bytes(value: Int8Array);
    get name(): string;
    set name(value: string);
    get contentType(): string;
    set contentType(value: string);
}
export declare namespace VideoUploadVideoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => VideoUploadVideoRequest;
    }
}
export declare interface ActorResource {
    searchActors(request: ActorSearchActorsRequest): Promise<Response<ActorSearchActorsResponse>>;
    searchActorsTypeahead(request: ActorSearchActorsTypeaheadRequest): Promise<Response<ActorSearchActorsTypeaheadResponse>>;
    getProfile(request: ActorGetProfileRequest): Promise<Response<ActorGetProfileResponse>>;
    updateProfile(request: ActorUpdateProfileRequest): Promise<Response<ActorUpdateProfileResponse>>;
    getProfiles(request: ActorGetProfilesRequest): Promise<Response<ActorGetProfilesResponse>>;
    getPreferences(request: ActorGetPreferencesRequest): Promise<Response<ActorGetPreferencesResponse>>;
    putPreferences(request: ActorPutPreferencesRequest): Promise<ResponseUnit>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.ActorResource": unique symbol;
    };
}
export declare interface FeedResource {
    getAuthorFeed(request: FeedGetAuthorFeedRequest): Promise<Response<FeedGetAuthorFeedResponse>>;
    getLikes(request: FeedGetLikesRequest): Promise<Response<FeedGetLikesResponse>>;
    getPostThread(request: FeedGetPostThreadRequest): Promise<Response<FeedGetPostThreadResponse>>;
    getPosts(request: FeedGetPostsRequest): Promise<Response<FeedGetPostsResponse>>;
    getPostVersions(request: FeedGetPostVersionsRequest): Promise<Response<FeedGetPostVersionsResponse>>;
    getQuotes(request: FeedGetQuotesRequest): Promise<Response<FeedGetQuotesResponse>>;
    getRepostedBy(request: FeedGetRepostedByRequest): Promise<Response<FeedGetRepostedByResponse>>;
    getTimeline(request: FeedGetTimelineRequest): Promise<Response<FeedGetTimelineResponse>>;
    getFeed(request: FeedGetFeedRequest): Promise<Response<FeedGetFeedResponse>>;
    getListFeed(request: FeedGetListFeedRequest): Promise<Response<FeedGetListFeedResponse>>;
    getActorFeeds(request: FeedGetActorFeedsRequest): Promise<Response<FeedGetActorFeedsResponse>>;
    getActorLikes(request: FeedGetActorLikesRequest): Promise<Response<FeedGetActorLikesResponse>>;
    searchPosts(request: FeedSearchPostsRequest): Promise<Response<FeedSearchPostsResponse>>;
    searchPostsV2(request: FeedSearchPostsV2Request): Promise<Response<FeedSearchPostsV2Response>>;
    getFeedGenerator(request: FeedGetFeedGeneratorRequest): Promise<Response<FeedGetFeedGeneratorResponse>>;
    getFeedGenerators(request: FeedGetFeedGeneratorsRequest): Promise<Response<FeedGetFeedGeneratorsResponse>>;
    like(request: FeedLikeRequest): Promise<Response<FeedLikeResponse>>;
    deleteLike(request: FeedDeleteLikeRequest): Promise<ResponseUnit>;
    post(request: FeedPostRequest): Promise<Response<FeedPostResponse>>;
    deletePost(request: FeedDeletePostRequest): Promise<ResponseUnit>;
    repost(request: FeedRepostRequest): Promise<Response<FeedRepostResponse>>;
    deleteRepost(request: FeedDeleteRepostRequest): Promise<ResponseUnit>;
    threadgate(request: FeedThreadgateRequest): Promise<Response<FeedThreadgateResponse>>;
    postgate(request: FeedPostgateRequest): Promise<Response<FeedPostgateResponse>>;
    createBookmark(request: FeedCreateBookmarkRequest): Promise<ResponseUnit>;
    deleteBookmark(request: FeedDeleteBookmarkRequest): Promise<ResponseUnit>;
    getBookmarks(request: FeedGetBookmarksRequest): Promise<Response<FeedGetBookmarksResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.FeedResource": unique symbol;
    };
}
export declare interface GraphResource {
    follow(request: GraphFollowRequest): Promise<Response<GraphFollowResponse>>;
    deleteFollow(request: GraphDeleteFollowRequest): Promise<ResponseUnit>;
    getFollowers(request: GraphGetFollowersRequest): Promise<Response<GraphGetFollowersResponse>>;
    getFollows(request: GraphGetFollowsRequest): Promise<Response<GraphGetFollowsResponse>>;
    getKnownFollowers(request: GraphGetKnownFollowersRequest): Promise<Response<GraphGetKnownFollowersResponse>>;
    getMutes(request: GraphGetMutesRequest): Promise<Response<GraphGetMutesResponse>>;
    muteActor(request: GraphMuteActorRequest): Promise<ResponseUnit>;
    unmuteActor(request: GraphUnmuteActorRequest): Promise<ResponseUnit>;
    block(request: GraphBlockRequest): Promise<Response<RepoCreateRecordResponse>>;
    deleteBlock(request: GraphDeleteBlockRequest): Promise<ResponseUnit>;
    getBlocks(request: GraphGetBlocksRequest): Promise<Response<GraphGetBlocksResponse>>;
    createList(request: GraphCreateListRequest): Promise<Response<RepoCreateRecordResponse>>;
    editList(request: GraphEditListRequest): Promise<Response<GraphEditListResponse>>;
    deleteList(request: GraphDeleteListRequest): Promise<ResponseUnit>;
    getList(request: GraphGetListRequest): Promise<Response<GraphGetListResponse>>;
    getLists(request: GraphGetListsRequest): Promise<Response<GraphGetListsResponse>>;
    addUserToList(request: GraphAddUserToListRequest): Promise<Response<RepoCreateRecordResponse>>;
    removeUserFromList(request: GraphRemoveUserFromListRequest): Promise<ResponseUnit>;
    getStarterPack(request: GraphGetStarterPackRequest): Promise<Response<GraphGetStarterPackResponse>>;
    getStarterPacks(request: GraphGetStarterPacksRequest): Promise<Response<GraphGetStarterPacksResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.GraphResource": unique symbol;
    };
}
export declare interface LabelerResource {
    getServices(request: LabelerGetServicesRequest): Promise<Response<LabelerGetServicesResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.LabelerResource": unique symbol;
    };
}
export declare interface NotificationResource {
    getUnreadCount(request: NotificationGetUnreadCountRequest): Promise<Response<NotificationGetUnreadCountResponse>>;
    listNotifications(request: NotificationListNotificationsRequest): Promise<Response<NotificationListNotificationsResponse>>;
    updateSeen(request: NotificationUpdateSeenRequest): Promise<ResponseUnit>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.NotificationResource": unique symbol;
    };
}
export declare interface UnspeccedResource {
    getPopular(request: UnspeccedGetPopularRequest): Promise<Response<UnspeccedGetPopularResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.UnspeccedResource": unique symbol;
    };
}
export declare interface VideoResource {
    getJobStatus(request: VideoGetJobStatusRequest): Promise<Response<VideoGetJobStatusResponse>>;
    getUploadLimits(request: VideoGetUploadLimitsRequest): Promise<Response<VideoGetUploadLimitsResponse>>;
    uploadVideo(request: VideoUploadVideoRequest): Promise<Response<JobStatus>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.app.bsky.VideoResource": unique symbol;
    };
}
export declare class JobStatus {
    constructor(jobId: string, did: string, state: string, progress?: Nullable<number>, blob?: Nullable<Blob>, error?: Nullable<string>, message?: Nullable<string>);
    copy(jobId?: string, did?: string, state?: string, progress?: Nullable<number>, blob?: Nullable<Blob>, error?: Nullable<string>, message?: Nullable<string>): JobStatus;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get jobId(): string;
    get did(): string;
    get state(): string;
    get progress(): Nullable<number>;
    get blob(): Nullable<Blob>;
    get error(): Nullable<string>;
    get message(): Nullable<string>;
}
export declare namespace JobStatus {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => JobStatus;
    }
}
export declare class UnspeccedGetPopularFeedGeneratorsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>, query?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>, query?: Nullable<string>): UnspeccedGetPopularFeedGeneratorsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get query(): Nullable<string>;
    set query(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace UnspeccedGetPopularFeedGeneratorsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedGetPopularFeedGeneratorsRequest;
    }
}
export declare class UnspeccedGetPopularFeedGeneratorsResponse {
    constructor(cursor?: Nullable<string>, feeds?: KtList<FeedDefsGeneratorView>);
    copy(cursor?: Nullable<string>, feeds?: KtList<FeedDefsGeneratorView>): UnspeccedGetPopularFeedGeneratorsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feeds(): KtList<FeedDefsGeneratorView>;
    set feeds(value: KtList<FeedDefsGeneratorView>);
}
export declare namespace UnspeccedGetPopularFeedGeneratorsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedGetPopularFeedGeneratorsResponse;
    }
}
export declare class UnspeccedGetPopularRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, includeNsfw?: Nullable<boolean>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, includeNsfw?: Nullable<boolean>, limit?: Nullable<number>, cursor?: Nullable<string>): UnspeccedGetPopularRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get includeNsfw(): Nullable<boolean>;
    set includeNsfw(value: Nullable<boolean>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace UnspeccedGetPopularRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedGetPopularRequest;
    }
}
export declare class UnspeccedGetPopularResponse {
    constructor(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>);
    copy(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>): UnspeccedGetPopularResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feed(): KtList<FeedDefsFeedViewPost>;
    set feed(value: KtList<FeedDefsFeedViewPost>);
}
export declare namespace UnspeccedGetPopularResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedGetPopularResponse;
    }
}
export declare class UnspeccedGetPostThreadV2Request extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, anchor?: string, above?: Nullable<boolean>, below?: Nullable<number>, branchingFactor?: Nullable<number>, sort?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, anchor?: string, above?: Nullable<boolean>, below?: Nullable<number>, branchingFactor?: Nullable<number>, sort?: Nullable<string>): UnspeccedGetPostThreadV2Request;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get anchor(): string;
    set anchor(value: string);
    get above(): Nullable<boolean>;
    set above(value: Nullable<boolean>);
    get below(): Nullable<number>;
    set below(value: Nullable<number>);
    get branchingFactor(): Nullable<number>;
    set branchingFactor(value: Nullable<number>);
    get sort(): Nullable<string>;
    set sort(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace UnspeccedGetPostThreadV2Request {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedGetPostThreadV2Request;
    }
}
export declare class UnspeccedGetPostThreadV2Response {
    constructor(thread?: KtList<UnspeccedDefsThreadItem>, threadgate?: Nullable<FeedDefsThreadgateView>, hasOtherReplies?: boolean);
    copy(thread?: KtList<UnspeccedDefsThreadItem>, threadgate?: Nullable<FeedDefsThreadgateView>, hasOtherReplies?: boolean): UnspeccedGetPostThreadV2Response;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get thread(): KtList<UnspeccedDefsThreadItem>;
    set thread(value: KtList<UnspeccedDefsThreadItem>);
    get threadgate(): Nullable<FeedDefsThreadgateView>;
    set threadgate(value: Nullable<FeedDefsThreadgateView>);
    get hasOtherReplies(): boolean;
    set hasOtherReplies(value: boolean);
}
export declare namespace UnspeccedGetPostThreadV2Response {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedGetPostThreadV2Response;
    }
}
export declare class UnspeccedSearchFeedsRequest implements MapRequest {
    constructor(q?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(q?: Nullable<string>): UnspeccedSearchFeedsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get q(): Nullable<string>;
    set q(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace UnspeccedSearchFeedsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedSearchFeedsRequest;
    }
}
export declare class UnspeccedSearchFeedsResponse {
    constructor(cid?: Nullable<string>, tid?: Nullable<string>, user?: Nullable<UndocSearchFeedsUser>, post?: Nullable<UndocSearchFeedsPost>);
    copy(cid?: Nullable<string>, tid?: Nullable<string>, user?: Nullable<UndocSearchFeedsUser>, post?: Nullable<UndocSearchFeedsPost>): UnspeccedSearchFeedsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get tid(): Nullable<string>;
    set tid(value: Nullable<string>);
    get user(): Nullable<UndocSearchFeedsUser>;
    set user(value: Nullable<UndocSearchFeedsUser>);
    get post(): Nullable<UndocSearchFeedsPost>;
    set post(value: Nullable<UndocSearchFeedsPost>);
}
export declare namespace UnspeccedSearchFeedsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UnspeccedSearchFeedsResponse;
    }
}
export declare class GroupDefsDisabledJoinLinkPreviewView extends GroupDefsJoinLinkPreviewUnion.$metadata$.constructor {
    constructor(type: string | undefined, code: string);
    copy(type?: string, code?: string): GroupDefsDisabledJoinLinkPreviewView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get code(): string;
}
export declare namespace GroupDefsDisabledJoinLinkPreviewView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsDisabledJoinLinkPreviewView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GroupDefsInvalidJoinLinkPreviewView extends GroupDefsJoinLinkPreviewUnion.$metadata$.constructor {
    constructor(type: string | undefined, code: string);
    copy(type?: string, code?: string): GroupDefsInvalidJoinLinkPreviewView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get code(): string;
}
export declare namespace GroupDefsInvalidJoinLinkPreviewView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsInvalidJoinLinkPreviewView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class GroupDefsJoinLinkPreviewUnion {
    constructor();
    abstract get type(): string;
    get asJoinLinkPreviewView(): Nullable<GroupDefsJoinLinkPreviewView>;
    get asDisabledJoinLinkPreviewView(): Nullable<GroupDefsDisabledJoinLinkPreviewView>;
    get asInvalidJoinLinkPreviewView(): Nullable<GroupDefsInvalidJoinLinkPreviewView>;
}
export declare namespace GroupDefsJoinLinkPreviewUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsJoinLinkPreviewUnion;
    }
}
export declare class GroupDefsJoinLinkPreviewView extends GroupDefsJoinLinkPreviewUnion.$metadata$.constructor {
    constructor(type: string | undefined, convoId: string, code: string, name: string, owner: ChatActorDefsProfileViewBasic, memberCount: number, memberLimit: number, requireApproval: boolean, joinRule: string, convo?: Nullable<ConvoDefsConvoView>, viewer?: Nullable<GroupDefsJoinLinkViewerState>);
    copy(type?: string, convoId?: string, code?: string, name?: string, owner?: ChatActorDefsProfileViewBasic, memberCount?: number, memberLimit?: number, requireApproval?: boolean, joinRule?: string, convo?: Nullable<ConvoDefsConvoView>, viewer?: Nullable<GroupDefsJoinLinkViewerState>): GroupDefsJoinLinkPreviewView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get convoId(): string;
    get code(): string;
    get name(): string;
    get owner(): ChatActorDefsProfileViewBasic;
    get memberCount(): number;
    get memberLimit(): number;
    get requireApproval(): boolean;
    get joinRule(): string;
    get convo(): Nullable<ConvoDefsConvoView>;
    get viewer(): Nullable<GroupDefsJoinLinkViewerState>;
}
export declare namespace GroupDefsJoinLinkPreviewView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsJoinLinkPreviewView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GroupDefsJoinLinkView {
    constructor(code: string, enabledStatus: string, requireApproval: boolean, joinRule: string, createdAt: string);
    copy(code?: string, enabledStatus?: string, requireApproval?: boolean, joinRule?: string, createdAt?: string): GroupDefsJoinLinkView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get code(): string;
    get enabledStatus(): string;
    get requireApproval(): boolean;
    get joinRule(): string;
    get createdAt(): string;
}
export declare namespace GroupDefsJoinLinkView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsJoinLinkView;
    }
}
export declare class GroupDefsJoinLinkViewerState {
    constructor(requestedAt?: Nullable<string>);
    copy(requestedAt?: Nullable<string>): GroupDefsJoinLinkViewerState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get requestedAt(): Nullable<string>;
}
export declare namespace GroupDefsJoinLinkViewerState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsJoinLinkViewerState;
    }
}
export declare class GroupDefsJoinRequestConvoView {
    constructor(convoId: string, name: string, owner: ChatActorDefsProfileViewBasic, memberCount: number, memberLimit: number, viewer: GroupDefsJoinLinkViewerState);
    copy(convoId?: string, name?: string, owner?: ChatActorDefsProfileViewBasic, memberCount?: number, memberLimit?: number, viewer?: GroupDefsJoinLinkViewerState): GroupDefsJoinRequestConvoView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convoId(): string;
    get name(): string;
    get owner(): ChatActorDefsProfileViewBasic;
    get memberCount(): number;
    get memberLimit(): number;
    get viewer(): GroupDefsJoinLinkViewerState;
}
export declare namespace GroupDefsJoinRequestConvoView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsJoinRequestConvoView;
    }
}
export declare class GroupDefsJoinRequestView {
    constructor(convoId: string, requestedBy: ChatActorDefsProfileViewBasic, requestedAt: string);
    copy(convoId?: string, requestedBy?: ChatActorDefsProfileViewBasic, requestedAt?: string): GroupDefsJoinRequestView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get convoId(): string;
    get requestedBy(): ChatActorDefsProfileViewBasic;
    get requestedAt(): string;
}
export declare namespace GroupDefsJoinRequestView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GroupDefsJoinRequestView;
    }
}
export declare class NotificationListNotificationsNotification {
    constructor(uri?: string, cid?: string, author?: ActorDefsProfileView, reason?: string, reasonSubject?: Nullable<string>, record?: Nullable<RecordUnion>, isRead?: boolean, indexedAt?: string);
    copy(uri?: string, cid?: string, author?: ActorDefsProfileView, reason?: string, reasonSubject?: Nullable<string>, record?: Nullable<RecordUnion>, isRead?: boolean, indexedAt?: string): NotificationListNotificationsNotification;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): string;
    set cid(value: string);
    get author(): ActorDefsProfileView;
    set author(value: ActorDefsProfileView);
    get reason(): string;
    set reason(value: string);
    get reasonSubject(): Nullable<string>;
    set reasonSubject(value: Nullable<string>);
    get record(): Nullable<RecordUnion>;
    set record(value: Nullable<RecordUnion>);
    get isRead(): boolean;
    set isRead(value: boolean);
    get indexedAt(): string;
    set indexedAt(value: string);
}
export declare namespace NotificationListNotificationsNotification {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => NotificationListNotificationsNotification;
    }
}
export declare class IdentityResolveHandleRequest implements MapRequest {
    constructor(handle?: Nullable<string>);
    toMap(): KtMutableMap<string, any>;
    get handle(): Nullable<string>;
    set handle(value: Nullable<string>);
    copy(handle?: Nullable<string>): IdentityResolveHandleRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace IdentityResolveHandleRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => IdentityResolveHandleRequest;
    }
}
export declare class IdentityResolveHandleResponse {
    constructor(did?: string);
    copy(did?: string): IdentityResolveHandleResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    set did(value: string);
}
export declare namespace IdentityResolveHandleResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => IdentityResolveHandleResponse;
    }
}
export declare class RepoApplyWritesRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, writes: KtList<RepoApplyWritesWrite>, repo?: Nullable<string>, validate?: Nullable<boolean>, swapCommit?: Nullable<string>);
    toJsonObject(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    toMappedJson(): string;
    copy(auth?: AuthProvider, writes?: KtList<RepoApplyWritesWrite>, repo?: Nullable<string>, validate?: Nullable<boolean>, swapCommit?: Nullable<string>): RepoApplyWritesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get writes(): KtList<RepoApplyWritesWrite>;
    set writes(value: KtList<RepoApplyWritesWrite>);
    get repo(): Nullable<string>;
    set repo(value: Nullable<string>);
    get validate(): Nullable<boolean>;
    set validate(value: Nullable<boolean>);
    get swapCommit(): Nullable<string>;
    set swapCommit(value: Nullable<string>);
}
export declare namespace RepoApplyWritesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesRequest;
    }
}
export declare class RepoApplyWritesResponse {
    constructor();
    get commit(): Nullable<RepoCommitMeta>;
    set commit(value: Nullable<RepoCommitMeta>);
    get results(): Nullable<KtList<RepoApplyWritesResult>>;
    set results(value: Nullable<KtList<RepoApplyWritesResult>>);
}
export declare namespace RepoApplyWritesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesResponse;
    }
}
export declare class RepoApplyWritesResult {
    constructor();
    get type(): Nullable<string>;
    set type(value: Nullable<string>);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get validationStatus(): Nullable<string>;
    set validationStatus(value: Nullable<string>);
    get isCreateResult(): boolean;
    get isUpdateResult(): boolean;
    get isDeleteResult(): boolean;
}
export declare namespace RepoApplyWritesResult {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesResult;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get CREATE_RESULT(): string;
                get UPDATE_RESULT(): string;
                get DELETE_RESULT(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class RepoApplyWritesWrite {
    private constructor();
    toJsonObject(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    abstract get type(): string;
    abstract get collection(): string;
}
export declare namespace RepoApplyWritesWrite {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesWrite;
    }
}
export declare class RepoApplyWritesCreate extends RepoApplyWritesWrite.$metadata$.constructor {
    constructor(collection: string, value: KtMap<string, any/* JsonElement */>/* JsonObject */, rkey?: Nullable<string>);
    copy(collection?: string, value?: KtMap<string, any/* JsonElement */>/* JsonObject */, rkey?: Nullable<string>): RepoApplyWritesCreate;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get collection(): string;
    get value(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    get rkey(): Nullable<string>;
    get type(): string;
}
export declare namespace RepoApplyWritesCreate {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesCreate;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class RepoApplyWritesUpdate extends RepoApplyWritesWrite.$metadata$.constructor {
    constructor(collection: string, rkey: string, value: KtMap<string, any/* JsonElement */>/* JsonObject */);
    copy(collection?: string, rkey?: string, value?: KtMap<string, any/* JsonElement */>/* JsonObject */): RepoApplyWritesUpdate;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get collection(): string;
    get rkey(): string;
    get value(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    get type(): string;
}
export declare namespace RepoApplyWritesUpdate {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesUpdate;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class RepoApplyWritesDelete extends RepoApplyWritesWrite.$metadata$.constructor {
    constructor(collection: string, rkey: string);
    copy(collection?: string, rkey?: string): RepoApplyWritesDelete;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get collection(): string;
    get rkey(): string;
    get type(): string;
}
export declare namespace RepoApplyWritesDelete {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoApplyWritesDelete;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class RepoCreateRecordRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, repo: string, collection: string, record: RecordUnion, rkey?: Nullable<string>, validate?: Nullable<boolean>, swapCommit?: Nullable<string>);
    toMap(): KtMutableMap<string, any>;
    copy(auth?: AuthProvider, repo?: string, collection?: string, record?: RecordUnion, rkey?: Nullable<string>, validate?: Nullable<boolean>, swapCommit?: Nullable<string>): RepoCreateRecordRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get repo(): string;
    set repo(value: string);
    get collection(): string;
    set collection(value: string);
    get record(): RecordUnion;
    set record(value: RecordUnion);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    get validate(): Nullable<boolean>;
    set validate(value: Nullable<boolean>);
    get swapCommit(): Nullable<string>;
    set swapCommit(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace RepoCreateRecordRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoCreateRecordRequest;
    }
}
export declare class RepoCreateRecordResponse {
    constructor();
    get uri(): string;
    set uri(value: string);
    get cid(): string;
    set cid(value: string);
}
export declare namespace RepoCreateRecordResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoCreateRecordResponse;
    }
}
export declare class RepoDeleteRecordRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, repo: string, collection: string, rkey: string, swapRecord?: Nullable<string>, swapCommit?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, repo?: string, collection?: string, rkey?: string, swapRecord?: Nullable<string>, swapCommit?: Nullable<string>): RepoDeleteRecordRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get repo(): string;
    set repo(value: string);
    get collection(): string;
    set collection(value: string);
    get rkey(): string;
    set rkey(value: string);
    get swapRecord(): Nullable<string>;
    set swapRecord(value: Nullable<string>);
    get swapCommit(): Nullable<string>;
    set swapCommit(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace RepoDeleteRecordRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoDeleteRecordRequest;
    }
}
export declare class RepoDescribeRepoRequest implements MapRequest {
    constructor(repo: string);
    toMap(): KtMap<string, any>;
    copy(repo?: string): RepoDescribeRepoRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get repo(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace RepoDescribeRepoRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoDescribeRepoRequest;
    }
}
export declare class RepoDescribeRepoResponse {
    constructor(handle: string, did: string, didDoc?: Nullable<DidDocUnion>, collections?: Nullable<KtList<string>>, handleIsCorrect?: boolean);
    copy(handle?: string, did?: string, didDoc?: Nullable<DidDocUnion>, collections?: Nullable<KtList<string>>, handleIsCorrect?: boolean): RepoDescribeRepoResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get handle(): string;
    get did(): string;
    get didDoc(): Nullable<DidDocUnion>;
    get collections(): Nullable<KtList<string>>;
    get handleIsCorrect(): boolean;
}
export declare namespace RepoDescribeRepoResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoDescribeRepoResponse;
    }
}
export declare class RepoGetRawRecordResponse {
    constructor(uri: string | undefined, cid: Nullable<string> | undefined, value: KtMap<string, any/* JsonElement */>/* JsonObject */);
    copy(uri?: string, cid?: Nullable<string>, value?: KtMap<string, any/* JsonElement */>/* JsonObject */): RepoGetRawRecordResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get value(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    set value(value: KtMap<string, any/* JsonElement */>/* JsonObject */);
}
export declare namespace RepoGetRawRecordResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoGetRawRecordResponse;
    }
}
export declare class RepoGetRecordRequest implements MapRequest {
    constructor(repo: string, collection: string, rkey?: Nullable<string>, uri?: Nullable<string>, cid?: Nullable<string>);
    toMap(): KtMap<string, any>;
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    copy(repo?: string, collection?: string, rkey?: Nullable<string>, uri?: Nullable<string>, cid?: Nullable<string>): RepoGetRecordRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get repo(): string;
    set repo(value: string);
    get collection(): string;
    set collection(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace RepoGetRecordRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoGetRecordRequest;
    }
}
export declare class RepoGetRecordResponse {
    constructor(uri: string | undefined, cid: Nullable<string> | undefined, value: RecordUnion);
    copy(uri?: string, cid?: Nullable<string>, value?: RecordUnion): RepoGetRecordResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get value(): RecordUnion;
    set value(value: RecordUnion);
}
export declare namespace RepoGetRecordResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoGetRecordResponse;
    }
}
export declare class RepoListRecordsRequest implements MapRequest {
    constructor(repo: string, collection: string);
    toMap(): KtMap<string, any>;
    copy(repo?: string, collection?: string): RepoListRecordsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get repo(): string;
    set repo(value: string);
    get collection(): string;
    set collection(value: string);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get reverse(): Nullable<boolean>;
    set reverse(value: Nullable<boolean>);
    get rkeyStart(): Nullable<string>;
    set rkeyStart(value: Nullable<string>);
    get rkeyEnd(): Nullable<string>;
    set rkeyEnd(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace RepoListRecordsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoListRecordsRequest;
    }
}
export declare class RepoListRecordsResponse {
    constructor(cursor?: Nullable<string>, records?: KtList<RepoListRecordsRecord>);
    copy(cursor?: Nullable<string>, records?: KtList<RepoListRecordsRecord>): RepoListRecordsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get records(): KtList<RepoListRecordsRecord>;
    set records(value: KtList<RepoListRecordsRecord>);
}
export declare namespace RepoListRecordsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoListRecordsResponse;
    }
}
export declare class RepoPutRawRecordRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, repo: string, collection: string, rkey: string, record: KtMap<string, any/* JsonElement */>/* JsonObject */, validate?: Nullable<boolean>, swapRecord?: Nullable<string>, swapCommit?: Nullable<string>);
    toJsonObject(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    toMappedJson(): string;
    copy(auth?: AuthProvider, repo?: string, collection?: string, rkey?: string, record?: KtMap<string, any/* JsonElement */>/* JsonObject */, validate?: Nullable<boolean>, swapRecord?: Nullable<string>, swapCommit?: Nullable<string>): RepoPutRawRecordRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get repo(): string;
    set repo(value: string);
    get collection(): string;
    set collection(value: string);
    get rkey(): string;
    set rkey(value: string);
    get record(): KtMap<string, any/* JsonElement */>/* JsonObject */;
    set record(value: KtMap<string, any/* JsonElement */>/* JsonObject */);
    get validate(): Nullable<boolean>;
    set validate(value: Nullable<boolean>);
    get swapRecord(): Nullable<string>;
    set swapRecord(value: Nullable<string>);
    get swapCommit(): Nullable<string>;
    set swapCommit(value: Nullable<string>);
}
export declare namespace RepoPutRawRecordRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoPutRawRecordRequest;
    }
}
export declare class RepoPutRecordRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, repo: string, collection: string, rkey: string, record: RecordUnion, swapRecord?: Nullable<string>, swapCommit?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, repo?: string, collection?: string, rkey?: string, record?: RecordUnion, swapRecord?: Nullable<string>, swapCommit?: Nullable<string>): RepoPutRecordRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get repo(): string;
    set repo(value: string);
    get collection(): string;
    set collection(value: string);
    get rkey(): string;
    set rkey(value: string);
    get record(): RecordUnion;
    set record(value: RecordUnion);
    get swapRecord(): Nullable<string>;
    set swapRecord(value: Nullable<string>);
    get swapCommit(): Nullable<string>;
    set swapCommit(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace RepoPutRecordRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoPutRecordRequest;
    }
}
export declare class RepoPutRecordResponse {
    constructor();
    get uri(): string;
    set uri(value: string);
    get cid(): string;
    set cid(value: string);
}
export declare namespace RepoPutRecordResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoPutRecordResponse;
    }
}
export declare class RepoUploadBlobRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, bytes: Int8Array, name?: string, contentType?: string);
    copy(auth?: AuthProvider, bytes?: Int8Array, name?: string, contentType?: string): RepoUploadBlobRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get bytes(): Int8Array;
    set bytes(value: Int8Array);
    get name(): string;
    set name(value: string);
    get contentType(): string;
    set contentType(value: string);
}
export declare namespace RepoUploadBlobRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoUploadBlobRequest;
    }
}
export declare class RepoUploadBlobResponse {
    constructor(blob?: Blob);
    copy(blob?: Blob): RepoUploadBlobResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get blob(): Blob;
    set blob(value: Blob);
}
export declare namespace RepoUploadBlobResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RepoUploadBlobResponse;
    }
}
export declare class AuthRequest {
    constructor(auth: AuthProvider);
    get auth(): AuthProvider;
}
export declare namespace AuthRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => AuthRequest;
    }
}
export declare class ErrorResponse {
    constructor(message: string | undefined, error: string, errorDescription?: string);
    messageForDisplay(): string;
    copy(message?: string, error?: string, errorDescription?: string): ErrorResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get message(): string;
    set message(value: string);
    get error(): string;
    set error(value: string);
    get errorDescription(): string;
    set errorDescription(value: string);
}
export declare namespace ErrorResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ErrorResponse;
    }
}
export declare interface MapRequest {
    toMappedJson(): string;
    toMap(): KtMap<string, any>;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.entity.share.MapRequest": unique symbol;
    };
}
export declare namespace MapRequest {
    namespace DefaultImpls {
        function toMappedJson($this: MapRequest): string;
        function addParam($this: MapRequest, _this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    }
}
export declare interface RKeyRequest {
    rkey: Nullable<string>;
    uri: Nullable<string>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.entity.share.RKeyRequest": unique symbol;
    };
}
export declare class RateLimit {
    constructor(limit?: Nullable<number>, remaining?: Nullable<number>, reset?: Nullable<bigint>, policy?: Nullable<string>, retryAfter?: Nullable<number>);
    copy(limit?: Nullable<number>, remaining?: Nullable<number>, reset?: Nullable<bigint>, policy?: Nullable<string>, retryAfter?: Nullable<number>): RateLimit;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get limit(): Nullable<number>;
    get remaining(): Nullable<number>;
    get reset(): Nullable<bigint>;
    get policy(): Nullable<string>;
    get retryAfter(): Nullable<number>;
}
export declare namespace RateLimit {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => RateLimit;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                from(headers: KtMap<string, KtList<string>>): Nullable<RateLimit>;
                private constructor();
            }
        }
    }
}
export declare interface RecordRequest {
    createdAt: Nullable<string>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.entity.share.RecordRequest": unique symbol;
    };
}
export declare class Response<T> {
    constructor(data: T, json: string, headers?: KtMap<string, KtList<string>>);
    copy(data?: T, json?: string, headers?: KtMap<string, KtList<string>>): Response<T>;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get data(): T;
    get json(): string;
    get headers(): KtMap<string, KtList<string>>;
    get rateLimit(): Nullable<RateLimit>;
}
export declare namespace Response {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new <T>() => Response<T>;
    }
}
export declare class ResponseUnit {
    constructor(json: string, headers?: KtMap<string, KtList<string>>);
    copy(json?: string, headers?: KtMap<string, KtList<string>>): ResponseUnit;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get json(): string;
    get headers(): KtMap<string, KtList<string>>;
    get rateLimit(): Nullable<RateLimit>;
}
export declare namespace ResponseUnit {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ResponseUnit;
    }
}
export declare class UndocSearchFeedsPost {
    constructor(createdAt?: Nullable<bigint>, text?: Nullable<string>, user?: Nullable<string>);
    copy(createdAt?: Nullable<bigint>, text?: Nullable<string>, user?: Nullable<string>): UndocSearchFeedsPost;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get createdAt(): Nullable<bigint>;
    set createdAt(value: Nullable<bigint>);
    get text(): Nullable<string>;
    set text(value: Nullable<string>);
    get user(): Nullable<string>;
    set user(value: Nullable<string>);
}
export declare namespace UndocSearchFeedsPost {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UndocSearchFeedsPost;
    }
}
export declare class UndocSearchFeedsUser {
    constructor(did?: Nullable<string>, handle?: Nullable<string>);
    copy(did?: Nullable<string>, handle?: Nullable<string>): UndocSearchFeedsUser;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): Nullable<string>;
    set did(value: Nullable<string>);
    get handle(): Nullable<string>;
    set handle(value: Nullable<string>);
}
export declare namespace UndocSearchFeedsUser {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => UndocSearchFeedsUser;
    }
}
export declare class GraphAddUserToListRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, userDid?: Nullable<string>, listUri?: Nullable<string>, createdAt?: Nullable<string>);
    toMap(): KtMap<string, any>;
    toListItem(): GraphListItem;
    copy(auth?: AuthProvider, userDid?: Nullable<string>, listUri?: Nullable<string>, createdAt?: Nullable<string>): GraphAddUserToListRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get userDid(): Nullable<string>;
    set userDid(value: Nullable<string>);
    get listUri(): Nullable<string>;
    set listUri(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphAddUserToListRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphAddUserToListRequest;
    }
}
export declare class GraphBlockRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, subject?: Nullable<string>, createdAt?: Nullable<string>);
    toMap(): KtMap<string, any>;
    toBlock(): GraphBlock;
    copy(auth?: AuthProvider, subject?: Nullable<string>, createdAt?: Nullable<string>): GraphBlockRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get subject(): Nullable<string>;
    set subject(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphBlockRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphBlockRequest;
    }
}
export declare class GraphCreateListRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, purpose: string | undefined, name: string, description: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<Blob>, labels?: Nullable<LabelDefsSelfLabels>, createdAt?: Nullable<string>);
    toMap(): KtMap<string, any>;
    toRecord(): GraphList;
    copy(auth?: AuthProvider, purpose?: string, name?: string, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<Blob>, labels?: Nullable<LabelDefsSelfLabels>, createdAt?: Nullable<string>): GraphCreateListRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphCreateListRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphCreateListRequest;
    }
}
export declare class GraphDeleteBlockRequest extends AuthRequest.$metadata$.constructor implements RKeyRequest {
    constructor(auth: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>);
    copy(auth?: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>): GraphDeleteBlockRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    readonly __doNotUseOrImplementIt: RKeyRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphDeleteBlockRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDeleteBlockRequest;
    }
}
export declare class GraphDeleteFollowRequest extends AuthRequest.$metadata$.constructor implements RKeyRequest {
    constructor(auth: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>);
    copy(auth?: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>): GraphDeleteFollowRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    readonly __doNotUseOrImplementIt: RKeyRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphDeleteFollowRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDeleteFollowRequest;
    }
}
export declare class GraphDeleteListRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, listUri: string);
    copy(auth?: AuthProvider, listUri?: string): GraphDeleteListRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get listUri(): string;
}
export declare namespace GraphDeleteListRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDeleteListRequest;
    }
}
export declare class GraphEditListRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, listUri: string, name: string, description: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<Blob>, labels?: Nullable<LabelDefsSelfLabels>);
    copy(auth?: AuthProvider, listUri?: string, name?: string, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<Blob>, labels?: Nullable<LabelDefsSelfLabels>): GraphEditListRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get listUri(): string;
    get name(): string;
    get description(): Nullable<string>;
    get descriptionFacets(): Nullable<KtList<RichtextFacet>>;
    get avatar(): Nullable<Blob>;
    get labels(): Nullable<LabelDefsSelfLabels>;
    set labels(value: Nullable<LabelDefsSelfLabels>);
}
export declare namespace GraphEditListRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphEditListRequest;
    }
}
export declare class GraphEditListResponse extends RepoPutRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace GraphEditListResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphEditListResponse;
    }
}
export declare class GraphFollowRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, subject?: Nullable<string>, createdAt?: Nullable<string>);
    toMap(): KtMap<string, any>;
    toFollow(): GraphFollow;
    copy(auth?: AuthProvider, subject?: Nullable<string>, createdAt?: Nullable<string>): GraphFollowRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get subject(): Nullable<string>;
    set subject(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphFollowRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphFollowRequest;
    }
}
export declare class GraphFollowResponse extends RepoCreateRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace GraphFollowResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphFollowResponse;
    }
}
export declare class GraphGetBlocksRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetBlocksRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetBlocksRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetBlocksRequest;
    }
}
export declare class GraphGetBlocksResponse {
    constructor(cursor?: Nullable<string>, blocks?: KtList<ActorDefsProfileView>);
    copy(cursor?: Nullable<string>, blocks?: KtList<ActorDefsProfileView>): GraphGetBlocksResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get blocks(): KtList<ActorDefsProfileView>;
    set blocks(value: KtList<ActorDefsProfileView>);
}
export declare namespace GraphGetBlocksResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetBlocksResponse;
    }
}
export declare class GraphGetFollowersRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetFollowersRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetFollowersRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetFollowersRequest;
    }
}
export declare class GraphGetFollowersResponse {
    constructor(cursor?: Nullable<string>, subject?: ActorDefsProfileView, followers?: KtList<ActorDefsProfileView>);
    copy(cursor?: Nullable<string>, subject?: ActorDefsProfileView, followers?: KtList<ActorDefsProfileView>): GraphGetFollowersResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get subject(): ActorDefsProfileView;
    set subject(value: ActorDefsProfileView);
    get followers(): KtList<ActorDefsProfileView>;
    set followers(value: KtList<ActorDefsProfileView>);
}
export declare namespace GraphGetFollowersResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetFollowersResponse;
    }
}
export declare class GraphGetFollowsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetFollowsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetFollowsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetFollowsRequest;
    }
}
export declare class GraphGetFollowsResponse {
    constructor(cursor?: Nullable<string>, subject?: ActorDefsProfileView, follows?: KtList<ActorDefsProfileView>);
    copy(cursor?: Nullable<string>, subject?: ActorDefsProfileView, follows?: KtList<ActorDefsProfileView>): GraphGetFollowsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get subject(): ActorDefsProfileView;
    set subject(value: ActorDefsProfileView);
    get follows(): KtList<ActorDefsProfileView>;
    set follows(value: KtList<ActorDefsProfileView>);
}
export declare namespace GraphGetFollowsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetFollowsResponse;
    }
}
export declare class GraphGetKnownFollowersRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetKnownFollowersRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetKnownFollowersRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetKnownFollowersRequest;
    }
}
export declare class GraphGetKnownFollowersResponse {
    constructor(cursor?: Nullable<string>, subject?: ActorDefsProfileView, followers?: KtList<ActorDefsProfileView>);
    copy(cursor?: Nullable<string>, subject?: ActorDefsProfileView, followers?: KtList<ActorDefsProfileView>): GraphGetKnownFollowersResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get subject(): ActorDefsProfileView;
    set subject(value: ActorDefsProfileView);
    get followers(): KtList<ActorDefsProfileView>;
    set followers(value: KtList<ActorDefsProfileView>);
}
export declare namespace GraphGetKnownFollowersResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetKnownFollowersResponse;
    }
}
export declare class GraphGetListRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, list?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, list?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetListRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get list(): Nullable<string>;
    set list(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetListRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetListRequest;
    }
}
export declare class GraphGetListResponse {
    constructor(cursor?: Nullable<string>, list?: GraphDefsListView, items?: KtList<GraphDefsListItemView>);
    copy(cursor?: Nullable<string>, list?: GraphDefsListView, items?: KtList<GraphDefsListItemView>): GraphGetListResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get list(): GraphDefsListView;
    set list(value: GraphDefsListView);
    get items(): KtList<GraphDefsListItemView>;
    set items(value: KtList<GraphDefsListItemView>);
}
export declare namespace GraphGetListResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetListResponse;
    }
}
export declare class GraphGetListsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetListsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetListsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetListsRequest;
    }
}
export declare class GraphGetListsResponse {
    constructor(cursor?: Nullable<string>, lists?: KtList<GraphDefsListView>);
    copy(cursor?: Nullable<string>, lists?: KtList<GraphDefsListView>): GraphGetListsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get lists(): KtList<GraphDefsListView>;
    set lists(value: KtList<GraphDefsListView>);
}
export declare namespace GraphGetListsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetListsResponse;
    }
}
export declare class GraphGetMutesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>): GraphGetMutesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetMutesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetMutesRequest;
    }
}
export declare class GraphGetMutesResponse {
    constructor(cursor?: Nullable<string>, mutes?: KtList<ActorDefsProfileView>);
    copy(cursor?: Nullable<string>, mutes?: KtList<ActorDefsProfileView>): GraphGetMutesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get mutes(): KtList<ActorDefsProfileView>;
    set mutes(value: KtList<ActorDefsProfileView>);
}
export declare namespace GraphGetMutesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetMutesResponse;
    }
}
export declare class GraphGetStarterPackRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, starterPack?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, starterPack?: Nullable<string>): GraphGetStarterPackRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get starterPack(): Nullable<string>;
    set starterPack(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetStarterPackRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetStarterPackRequest;
    }
}
export declare class GraphGetStarterPackResponse {
    constructor(starterPack: GraphDefsStarterPackView);
    copy(starterPack?: GraphDefsStarterPackView): GraphGetStarterPackResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get starterPack(): GraphDefsStarterPackView;
    set starterPack(value: GraphDefsStarterPackView);
}
export declare namespace GraphGetStarterPackResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetStarterPackResponse;
    }
}
export declare class GraphGetStarterPacksRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uris?: Nullable<KtList<string>>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uris?: Nullable<KtList<string>>): GraphGetStarterPacksRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uris(): Nullable<KtList<string>>;
    set uris(value: Nullable<KtList<string>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphGetStarterPacksRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetStarterPacksRequest;
    }
}
export declare class GraphGetStarterPacksResponse {
    constructor(starterPacks: KtList<GraphDefsStarterPackViewBasic>);
    copy(starterPacks?: KtList<GraphDefsStarterPackViewBasic>): GraphGetStarterPacksResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get starterPacks(): KtList<GraphDefsStarterPackViewBasic>;
    set starterPacks(value: KtList<GraphDefsStarterPackViewBasic>);
}
export declare namespace GraphGetStarterPacksResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphGetStarterPacksResponse;
    }
}
export declare class GraphMuteActorRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, onlyReposts?: Nullable<boolean>, onlyQuoteposts?: Nullable<boolean>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, onlyReposts?: Nullable<boolean>, onlyQuoteposts?: Nullable<boolean>): GraphMuteActorRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get onlyReposts(): Nullable<boolean>;
    set onlyReposts(value: Nullable<boolean>);
    get onlyQuoteposts(): Nullable<boolean>;
    set onlyQuoteposts(value: Nullable<boolean>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphMuteActorRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphMuteActorRequest;
    }
}
export declare class GraphRemoveUserFromListRequest extends AuthRequest.$metadata$.constructor implements RKeyRequest {
    constructor(auth: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>);
    copy(auth?: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>): GraphRemoveUserFromListRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    readonly __doNotUseOrImplementIt: RKeyRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphRemoveUserFromListRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphRemoveUserFromListRequest;
    }
}
export declare class GraphUnmuteActorRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>): GraphUnmuteActorRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace GraphUnmuteActorRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphUnmuteActorRequest;
    }
}
export declare class GraphBlock extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, subject?: Nullable<string>, createdAt?: Nullable<string>);
    copy(type?: string, subject?: Nullable<string>, createdAt?: Nullable<string>): GraphBlock;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get subject(): Nullable<string>;
    set subject(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
}
export declare namespace GraphBlock {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphBlock;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphDefsListItemView {
    constructor(type?: string, uri?: Nullable<string>, subject?: Nullable<ActorDefsProfileView>);
    copy(type?: string, uri?: Nullable<string>, subject?: Nullable<ActorDefsProfileView>): GraphDefsListItemView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get subject(): Nullable<ActorDefsProfileView>;
    set subject(value: Nullable<ActorDefsProfileView>);
}
export declare namespace GraphDefsListItemView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDefsListItemView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphDefsListView extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, name?: Nullable<string>, purpose?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: KtList<RichtextFacet>, avatar?: Nullable<string>, viewer?: Nullable<GraphDefsListViewerState>, indexedAt?: Nullable<string>, listItemCount?: Nullable<number>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, creator?: Nullable<ActorDefsProfileView>, name?: Nullable<string>, purpose?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: KtList<RichtextFacet>, avatar?: Nullable<string>, viewer?: Nullable<GraphDefsListViewerState>, indexedAt?: Nullable<string>, listItemCount?: Nullable<number>): GraphDefsListView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get creator(): Nullable<ActorDefsProfileView>;
    set creator(value: Nullable<ActorDefsProfileView>);
    get name(): Nullable<string>;
    set name(value: Nullable<string>);
    get purpose(): Nullable<string>;
    set purpose(value: Nullable<string>);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get descriptionFacets(): KtList<RichtextFacet>;
    set descriptionFacets(value: KtList<RichtextFacet>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get viewer(): Nullable<GraphDefsListViewerState>;
    set viewer(value: Nullable<GraphDefsListViewerState>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get listItemCount(): Nullable<number>;
    set listItemCount(value: Nullable<number>);
}
export declare namespace GraphDefsListView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDefsListView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphDefsListViewBasic {
    constructor(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, name?: Nullable<string>, purpose?: Nullable<string>, avatar?: Nullable<string>, viewer?: Nullable<GraphDefsListViewerState>, indexedAt?: Nullable<string>, listItemCount?: Nullable<number>);
    copy(type?: string, uri?: Nullable<string>, cid?: Nullable<string>, name?: Nullable<string>, purpose?: Nullable<string>, avatar?: Nullable<string>, viewer?: Nullable<GraphDefsListViewerState>, indexedAt?: Nullable<string>, listItemCount?: Nullable<number>): GraphDefsListViewBasic;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get name(): Nullable<string>;
    set name(value: Nullable<string>);
    get purpose(): Nullable<string>;
    set purpose(value: Nullable<string>);
    get avatar(): Nullable<string>;
    set avatar(value: Nullable<string>);
    get viewer(): Nullable<GraphDefsListViewerState>;
    set viewer(value: Nullable<GraphDefsListViewerState>);
    get indexedAt(): Nullable<string>;
    set indexedAt(value: Nullable<string>);
    get listItemCount(): Nullable<number>;
    set listItemCount(value: Nullable<number>);
}
export declare namespace GraphDefsListViewBasic {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDefsListViewBasic;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphDefsListViewerState {
    constructor(repost?: Nullable<string>, like?: Nullable<string>, replyDisabled?: Nullable<boolean>);
    copy(repost?: Nullable<string>, like?: Nullable<string>, replyDisabled?: Nullable<boolean>): GraphDefsListViewerState;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get repost(): Nullable<string>;
    set repost(value: Nullable<string>);
    get like(): Nullable<string>;
    set like(value: Nullable<string>);
    get replyDisabled(): Nullable<boolean>;
    set replyDisabled(value: Nullable<boolean>);
}
export declare namespace GraphDefsListViewerState {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDefsListViewerState;
    }
}
export declare class GraphDefsStarterPackView {
    constructor(uri: string, cid: string, record: RecordUnion, creator: ActorDefsProfileViewBasic, list: Nullable<GraphDefsListViewBasic> | undefined, listItemsSample: Nullable<KtList<GraphDefsListItemView>> | undefined, feeds: Nullable<KtList<FeedDefsGeneratorView>> | undefined, joinedWeekCount: Nullable<number> | undefined, joinedAllTimeCount: Nullable<number> | undefined, labels: Nullable<KtList<LabelDefsLabel>> | undefined, indexedAt: string);
    copy(uri?: string, cid?: string, record?: RecordUnion, creator?: ActorDefsProfileViewBasic, list?: Nullable<GraphDefsListViewBasic>, listItemsSample?: Nullable<KtList<GraphDefsListItemView>>, feeds?: Nullable<KtList<FeedDefsGeneratorView>>, joinedWeekCount?: Nullable<number>, joinedAllTimeCount?: Nullable<number>, labels?: Nullable<KtList<LabelDefsLabel>>, indexedAt?: string): GraphDefsStarterPackView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    get cid(): string;
    get record(): RecordUnion;
    get creator(): ActorDefsProfileViewBasic;
    get list(): Nullable<GraphDefsListViewBasic>;
    get listItemsSample(): Nullable<KtList<GraphDefsListItemView>>;
    get feeds(): Nullable<KtList<FeedDefsGeneratorView>>;
    get joinedWeekCount(): Nullable<number>;
    get joinedAllTimeCount(): Nullable<number>;
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    get indexedAt(): string;
}
export declare namespace GraphDefsStarterPackView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDefsStarterPackView;
    }
}
export declare class GraphDefsStarterPackViewBasic extends EmbedRecordViewUnion.$metadata$.constructor {
    constructor(type: string | undefined, uri: string, cid: string, record: RecordUnion, creator: ActorDefsProfileViewBasic, listItemCount: Nullable<number> | undefined, joinedWeekCount: Nullable<number> | undefined, joinedAllTimeCount: Nullable<number> | undefined, labels: Nullable<KtList<LabelDefsLabel>> | undefined, indexedAt: string);
    copy(type?: string, uri?: string, cid?: string, record?: RecordUnion, creator?: ActorDefsProfileViewBasic, listItemCount?: Nullable<number>, joinedWeekCount?: Nullable<number>, joinedAllTimeCount?: Nullable<number>, labels?: Nullable<KtList<LabelDefsLabel>>, indexedAt?: string): GraphDefsStarterPackViewBasic;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get uri(): string;
    get cid(): string;
    get record(): RecordUnion;
    get creator(): ActorDefsProfileViewBasic;
    get listItemCount(): Nullable<number>;
    get joinedWeekCount(): Nullable<number>;
    get joinedAllTimeCount(): Nullable<number>;
    get labels(): Nullable<KtList<LabelDefsLabel>>;
    get indexedAt(): string;
}
export declare namespace GraphDefsStarterPackViewBasic {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphDefsStarterPackViewBasic;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphFollow extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, subject?: Nullable<string>, createdAt?: Nullable<string>);
    copy(type?: string, subject?: Nullable<string>, createdAt?: Nullable<string>): GraphFollow;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get subject(): Nullable<string>;
    set subject(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
}
export declare namespace GraphFollow {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphFollow;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphList extends RecordUnion.$metadata$.constructor {
    constructor(purpose?: Nullable<string>, name?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<Blob>, labels?: Nullable<LabelDefsSelfLabels>, createdAt?: Nullable<string>);
    copy(purpose?: Nullable<string>, name?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, avatar?: Nullable<Blob>, labels?: Nullable<LabelDefsSelfLabels>, createdAt?: Nullable<string>): GraphList;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get purpose(): Nullable<string>;
    get name(): Nullable<string>;
    get description(): Nullable<string>;
    get descriptionFacets(): Nullable<KtList<RichtextFacet>>;
    get avatar(): Nullable<Blob>;
    get labels(): Nullable<LabelDefsSelfLabels>;
    set labels(value: Nullable<LabelDefsSelfLabels>);
    get createdAt(): Nullable<string>;
    get type(): string;
    set type(value: string);
}
export declare namespace GraphList {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphList;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphListItem extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, subject?: Nullable<string>, list?: Nullable<string>, createdAt?: Nullable<string>);
    copy(type?: string, subject?: Nullable<string>, list?: Nullable<string>, createdAt?: Nullable<string>): GraphListItem;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get subject(): Nullable<string>;
    set subject(value: Nullable<string>);
    get list(): Nullable<string>;
    set list(value: Nullable<string>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
}
export declare namespace GraphListItem {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphListItem;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphStarterPack extends RecordUnion.$metadata$.constructor {
    constructor(type?: string, name?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, list?: Nullable<string>, feeds?: Nullable<KtList<GraphStarterPackFeedItem>>, createdAt?: Nullable<string>);
    copy(type?: string, name?: Nullable<string>, description?: Nullable<string>, descriptionFacets?: Nullable<KtList<RichtextFacet>>, list?: Nullable<string>, feeds?: Nullable<KtList<GraphStarterPackFeedItem>>, createdAt?: Nullable<string>): GraphStarterPack;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get name(): Nullable<string>;
    set name(value: Nullable<string>);
    get description(): Nullable<string>;
    set description(value: Nullable<string>);
    get descriptionFacets(): Nullable<KtList<RichtextFacet>>;
    set descriptionFacets(value: Nullable<KtList<RichtextFacet>>);
    get list(): Nullable<string>;
    set list(value: Nullable<string>);
    get feeds(): Nullable<KtList<GraphStarterPackFeedItem>>;
    set feeds(value: Nullable<KtList<GraphStarterPackFeedItem>>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
}
export declare namespace GraphStarterPack {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphStarterPack;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class GraphStarterPackFeedItem {
    constructor(uri: string);
    copy(uri?: string): GraphStarterPackFeedItem;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
}
export declare namespace GraphStarterPackFeedItem {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => GraphStarterPackFeedItem;
    }
}
export declare class LabelerGetServicesRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, dids?: KtList<string>, detailed?: Nullable<boolean>);
    copy(auth?: AuthProvider, dids?: KtList<string>, detailed?: Nullable<boolean>): LabelerGetServicesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get dids(): KtList<string>;
    set dids(value: KtList<string>);
    get detailed(): Nullable<boolean>;
    set detailed(value: Nullable<boolean>);
}
export declare namespace LabelerGetServicesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerGetServicesRequest;
    }
}
export declare class LabelerGetServicesResponse {
    constructor(views?: KtList<LabelerViewUnion>);
    copy(views?: KtList<LabelerViewUnion>): LabelerGetServicesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get views(): KtList<LabelerViewUnion>;
    set views(value: KtList<LabelerViewUnion>);
}
export declare namespace LabelerGetServicesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => LabelerGetServicesResponse;
    }
}
export declare class XrpcQueryRequest extends AuthRequest.$metadata$.constructor {
    constructor(auth: AuthProvider, nsid: string, params?: Nullable<KtMap<string, any>>, proxy?: Nullable<string>, headers?: Nullable<KtMap<string, string>>);
    copy(auth?: AuthProvider, nsid?: string, params?: Nullable<KtMap<string, any>>, proxy?: Nullable<string>, headers?: Nullable<KtMap<string, string>>): XrpcQueryRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get nsid(): string;
    set nsid(value: string);
    get params(): Nullable<KtMap<string, any>>;
    set params(value: Nullable<KtMap<string, any>>);
    get proxy(): Nullable<string>;
    set proxy(value: Nullable<string>);
    get headers(): Nullable<KtMap<string, string>>;
    set headers(value: Nullable<KtMap<string, string>>);
}
export declare namespace XrpcQueryRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => XrpcQueryRequest;
    }
}
export declare class FeedCreateBookmarkRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri: string, cid: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string, cid?: string): FeedCreateBookmarkRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    get cid(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedCreateBookmarkRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedCreateBookmarkRequest;
    }
}
export declare class FeedDeleteBookmarkRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string): FeedDeleteBookmarkRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedDeleteBookmarkRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDeleteBookmarkRequest;
    }
}
export declare class FeedDeleteLikeRequest extends AuthRequest.$metadata$.constructor implements RKeyRequest {
    constructor(auth: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>);
    copy(auth?: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>): FeedDeleteLikeRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    readonly __doNotUseOrImplementIt: RKeyRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedDeleteLikeRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDeleteLikeRequest;
    }
}
export declare class FeedDeletePostRequest extends AuthRequest.$metadata$.constructor implements RKeyRequest {
    constructor(auth: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>);
    copy(auth?: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>): FeedDeletePostRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    readonly __doNotUseOrImplementIt: RKeyRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedDeletePostRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDeletePostRequest;
    }
}
export declare class FeedDeleteRepostRequest extends AuthRequest.$metadata$.constructor implements RKeyRequest {
    constructor(auth: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>);
    copy(auth?: AuthProvider, uri?: Nullable<string>, rkey?: Nullable<string>): FeedDeleteRepostRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): Nullable<string>;
    set uri(value: Nullable<string>);
    get rkey(): Nullable<string>;
    set rkey(value: Nullable<string>);
    readonly __doNotUseOrImplementIt: RKeyRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedDeleteRepostRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedDeleteRepostRequest;
    }
}
export declare class FeedGetActorFeedsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetActorFeedsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetActorFeedsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetActorFeedsRequest;
    }
}
export declare class FeedGetActorFeedsResponse {
    constructor(cursor?: Nullable<string>, feeds?: KtList<FeedDefsGeneratorView>);
    copy(cursor?: Nullable<string>, feeds?: KtList<FeedDefsGeneratorView>): FeedGetActorFeedsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feeds(): KtList<FeedDefsGeneratorView>;
    set feeds(value: KtList<FeedDefsGeneratorView>);
}
export declare namespace FeedGetActorFeedsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetActorFeedsResponse;
    }
}
export declare class FeedGetActorLikesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetActorLikesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): Nullable<string>;
    set actor(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetActorLikesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetActorLikesRequest;
    }
}
export declare class FeedGetActorLikesResponse {
    constructor(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>);
    copy(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>): FeedGetActorLikesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feed(): KtList<FeedDefsFeedViewPost>;
    set feed(value: KtList<FeedDefsFeedViewPost>);
}
export declare namespace FeedGetActorLikesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetActorLikesResponse;
    }
}
export declare class FeedGetAuthorFeedRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, actor?: string, limit?: Nullable<number>, cursor?: Nullable<string>, filter?: Nullable<FeedGetAuthorFeedRequest.Filter>, includePins?: boolean);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, actor?: string, limit?: Nullable<number>, cursor?: Nullable<string>, filter?: Nullable<FeedGetAuthorFeedRequest.Filter>, includePins?: boolean): FeedGetAuthorFeedRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get actor(): string;
    set actor(value: string);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get filter(): Nullable<FeedGetAuthorFeedRequest.Filter>;
    set filter(value: Nullable<FeedGetAuthorFeedRequest.Filter>);
    get includePins(): boolean;
    set includePins(value: boolean);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetAuthorFeedRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetAuthorFeedRequest;
    }
    abstract class Filter {
        private constructor();
        static get PostsWithReplies(): FeedGetAuthorFeedRequest.Filter & {
            get name(): "PostsWithReplies";
            get ordinal(): 0;
        };
        static get PostsNoReplies(): FeedGetAuthorFeedRequest.Filter & {
            get name(): "PostsNoReplies";
            get ordinal(): 1;
        };
        static get PostsWithMedia(): FeedGetAuthorFeedRequest.Filter & {
            get name(): "PostsWithMedia";
            get ordinal(): 2;
        };
        static get PostsWithVideo(): FeedGetAuthorFeedRequest.Filter & {
            get name(): "PostsWithVideo";
            get ordinal(): 3;
        };
        static get PostsAndAuthorThreads(): FeedGetAuthorFeedRequest.Filter & {
            get name(): "PostsAndAuthorThreads";
            get ordinal(): 4;
        };
        static values(): [typeof FeedGetAuthorFeedRequest.Filter.PostsWithReplies, typeof FeedGetAuthorFeedRequest.Filter.PostsNoReplies, typeof FeedGetAuthorFeedRequest.Filter.PostsWithMedia, typeof FeedGetAuthorFeedRequest.Filter.PostsWithVideo, typeof FeedGetAuthorFeedRequest.Filter.PostsAndAuthorThreads];
        static valueOf(value: string): FeedGetAuthorFeedRequest.Filter;
        get name(): "PostsWithReplies" | "PostsNoReplies" | "PostsWithMedia" | "PostsWithVideo" | "PostsAndAuthorThreads";
        get ordinal(): 0 | 1 | 2 | 3 | 4;
        get value(): string;
    }
    namespace Filter {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            const constructor: abstract new () => Filter;
        }
    }
}
export declare class FeedGetAuthorFeedResponse {
    constructor(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>);
    copy(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>): FeedGetAuthorFeedResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feed(): KtList<FeedDefsFeedViewPost>;
    set feed(value: KtList<FeedDefsFeedViewPost>);
}
export declare namespace FeedGetAuthorFeedResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetAuthorFeedResponse;
    }
}
export declare class FeedGetBookmarksRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetBookmarksRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    get cursor(): Nullable<string>;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetBookmarksRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetBookmarksRequest;
    }
}
export declare class FeedGetBookmarksResponse {
    constructor(cursor: Nullable<string> | undefined, bookmarks: KtList<FeedDefsBookmarkView>);
    copy(cursor?: Nullable<string>, bookmarks?: KtList<FeedDefsBookmarkView>): FeedGetBookmarksResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    get bookmarks(): KtList<FeedDefsBookmarkView>;
}
export declare namespace FeedGetBookmarksResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetBookmarksResponse;
    }
}
export declare class FeedGetFeedGeneratorRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, feed?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, feed?: Nullable<string>): FeedGetFeedGeneratorRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get feed(): Nullable<string>;
    set feed(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetFeedGeneratorRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetFeedGeneratorRequest;
    }
}
export declare class FeedGetFeedGeneratorResponse {
    constructor(view?: Nullable<FeedDefsGeneratorView>, online?: Nullable<boolean>, valid?: Nullable<boolean>);
    copy(view?: Nullable<FeedDefsGeneratorView>, online?: Nullable<boolean>, valid?: Nullable<boolean>): FeedGetFeedGeneratorResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get view(): Nullable<FeedDefsGeneratorView>;
    set view(value: Nullable<FeedDefsGeneratorView>);
    get online(): Nullable<boolean>;
    set online(value: Nullable<boolean>);
    get valid(): Nullable<boolean>;
    set valid(value: Nullable<boolean>);
}
export declare namespace FeedGetFeedGeneratorResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetFeedGeneratorResponse;
    }
}
export declare class FeedGetFeedGeneratorsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, feeds?: Nullable<KtList<string>>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, feeds?: Nullable<KtList<string>>): FeedGetFeedGeneratorsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get feeds(): Nullable<KtList<string>>;
    set feeds(value: Nullable<KtList<string>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetFeedGeneratorsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetFeedGeneratorsRequest;
    }
}
export declare class FeedGetFeedGeneratorsResponse {
    constructor(feeds?: KtList<FeedDefsGeneratorView>);
    copy(feeds?: KtList<FeedDefsGeneratorView>): FeedGetFeedGeneratorsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get feeds(): KtList<FeedDefsGeneratorView>;
    set feeds(value: KtList<FeedDefsGeneratorView>);
}
export declare namespace FeedGetFeedGeneratorsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetFeedGeneratorsResponse;
    }
}
export declare class FeedGetFeedRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, feed?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, feed?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetFeedRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get feed(): Nullable<string>;
    set feed(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetFeedRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetFeedRequest;
    }
}
export declare class FeedGetFeedResponse {
    constructor(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>);
    copy(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>): FeedGetFeedResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feed(): KtList<FeedDefsFeedViewPost>;
    set feed(value: KtList<FeedDefsFeedViewPost>);
}
export declare namespace FeedGetFeedResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetFeedResponse;
    }
}
export declare class FeedGetLikesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri?: string, cid?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string, cid?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetLikesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetLikesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetLikesRequest;
    }
}
export declare class FeedGetLikesResponse {
    constructor(uri?: string, cid?: Nullable<string>, cursor?: Nullable<string>, likes?: KtList<FeedGetLikesLike>);
    copy(uri?: string, cid?: Nullable<string>, cursor?: Nullable<string>, likes?: KtList<FeedGetLikesLike>): FeedGetLikesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get likes(): KtList<FeedGetLikesLike>;
    set likes(value: KtList<FeedGetLikesLike>);
}
export declare namespace FeedGetLikesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetLikesResponse;
    }
}
export declare class FeedGetListFeedRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, list?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, list?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetListFeedRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get list(): Nullable<string>;
    set list(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetListFeedRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetListFeedRequest;
    }
}
export declare class FeedGetListFeedResponse {
    constructor(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>);
    copy(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>): FeedGetListFeedResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feed(): KtList<FeedDefsFeedViewPost>;
    set feed(value: KtList<FeedDefsFeedViewPost>);
}
export declare namespace FeedGetListFeedResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetListFeedResponse;
    }
}
export declare class FeedGetPostThreadRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri?: string, depth?: Nullable<number>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string, depth?: Nullable<number>): FeedGetPostThreadRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    set uri(value: string);
    get depth(): Nullable<number>;
    set depth(value: Nullable<number>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetPostThreadRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetPostThreadRequest;
    }
}
export declare class FeedGetPostThreadResponse {
    constructor(thread?: Nullable<FeedDefsThreadUnion>);
    copy(thread?: Nullable<FeedDefsThreadUnion>): FeedGetPostThreadResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get thread(): Nullable<FeedDefsThreadUnion>;
    set thread(value: Nullable<FeedDefsThreadUnion>);
}
export declare namespace FeedGetPostThreadResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetPostThreadResponse;
    }
}
export declare class FeedGetPostVersionsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri?: string);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string): FeedGetPostVersionsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    set uri(value: string);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetPostVersionsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetPostVersionsRequest;
    }
}
export declare class FeedGetPostVersionsResponse {
    constructor(uri?: string, versions?: KtList<FeedDefsPostView>);
    copy(uri?: string, versions?: KtList<FeedDefsPostView>): FeedGetPostVersionsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get versions(): KtList<FeedDefsPostView>;
    set versions(value: KtList<FeedDefsPostView>);
}
export declare namespace FeedGetPostVersionsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetPostVersionsResponse;
    }
}
export declare class FeedGetPostsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uris?: Nullable<KtList<string>>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uris?: Nullable<KtList<string>>): FeedGetPostsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uris(): Nullable<KtList<string>>;
    set uris(value: Nullable<KtList<string>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetPostsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetPostsRequest;
    }
}
export declare class FeedGetPostsResponse {
    constructor(posts?: KtList<FeedDefsPostView>);
    copy(posts?: KtList<FeedDefsPostView>): FeedGetPostsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get posts(): KtList<FeedDefsPostView>;
    set posts(value: KtList<FeedDefsPostView>);
}
export declare namespace FeedGetPostsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetPostsResponse;
    }
}
export declare class FeedGetQuotesRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri?: string, cid?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>, sort?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string, cid?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>, sort?: Nullable<string>): FeedGetQuotesRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get sort(): Nullable<string>;
    set sort(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetQuotesRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetQuotesRequest;
    }
}
export declare class FeedGetQuotesResponse {
    constructor(uri?: string, cid?: Nullable<string>, cursor?: Nullable<string>, posts?: KtList<FeedDefsPostView>);
    copy(uri?: string, cid?: Nullable<string>, cursor?: Nullable<string>, posts?: KtList<FeedDefsPostView>): FeedGetQuotesResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get posts(): KtList<FeedDefsPostView>;
    set posts(value: KtList<FeedDefsPostView>);
}
export declare namespace FeedGetQuotesResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetQuotesResponse;
    }
}
export declare class FeedGetRepostedByRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, uri?: string, cid?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, uri?: string, cid?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetRepostedByRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetRepostedByRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetRepostedByRequest;
    }
}
export declare class FeedGetRepostedByResponse {
    constructor(uri?: string, cid?: Nullable<string>, cursor?: Nullable<string>, repostedBy?: KtList<ActorDefsProfileView>);
    copy(uri?: string, cid?: Nullable<string>, cursor?: Nullable<string>, repostedBy?: KtList<ActorDefsProfileView>): FeedGetRepostedByResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get uri(): string;
    set uri(value: string);
    get cid(): Nullable<string>;
    set cid(value: Nullable<string>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get repostedBy(): KtList<ActorDefsProfileView>;
    set repostedBy(value: KtList<ActorDefsProfileView>);
}
export declare namespace FeedGetRepostedByResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetRepostedByResponse;
    }
}
export declare class FeedGetSuggestedFeedsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetSuggestedFeedsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetSuggestedFeedsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetSuggestedFeedsRequest;
    }
}
export declare class FeedGetSuggestedFeedsResponse {
    constructor(cursor?: Nullable<string>, feeds?: KtList<FeedDefsGeneratorView>);
    copy(cursor?: Nullable<string>, feeds?: KtList<FeedDefsGeneratorView>): FeedGetSuggestedFeedsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feeds(): KtList<FeedDefsGeneratorView>;
    set feeds(value: KtList<FeedDefsGeneratorView>);
}
export declare namespace FeedGetSuggestedFeedsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetSuggestedFeedsResponse;
    }
}
export declare class FeedGetTimelineRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, algorithm?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, algorithm?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedGetTimelineRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get algorithm(): Nullable<string>;
    set algorithm(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedGetTimelineRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetTimelineRequest;
    }
}
export declare class FeedGetTimelineResponse {
    constructor(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>);
    copy(cursor?: Nullable<string>, feed?: KtList<FeedDefsFeedViewPost>): FeedGetTimelineResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get feed(): KtList<FeedDefsFeedViewPost>;
    set feed(value: KtList<FeedDefsFeedViewPost>);
}
export declare namespace FeedGetTimelineResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedGetTimelineResponse;
    }
}
export declare class FeedLikeRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>);
    toMap(): KtMap<string, any>;
    toLike(): FeedLike;
    copy(auth?: AuthProvider, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>): FeedLikeRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get subject(): Nullable<RepoStrongRef>;
    set subject(value: Nullable<RepoStrongRef>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get via(): Nullable<RepoStrongRef>;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedLikeRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedLikeRequest;
    }
}
export declare class FeedLikeResponse extends RepoCreateRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace FeedLikeResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedLikeResponse;
    }
}
export declare class FeedPostRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, text?: string, langs?: Nullable<KtList<string>>, labels?: Nullable<LabelDefsSelfLabels>, facets?: Nullable<KtList<RichtextFacet>>, reply?: Nullable<FeedPostReplyRef>, embed?: Nullable<EmbedUnion>, createdAt?: Nullable<string>, via?: Nullable<string>, mochottLongPost?: Nullable<RepoStrongRef>);
    toMap(): KtMap<string, any>;
    toPost(): FeedPost;
    copy(auth?: AuthProvider, text?: string, langs?: Nullable<KtList<string>>, labels?: Nullable<LabelDefsSelfLabels>, facets?: Nullable<KtList<RichtextFacet>>, reply?: Nullable<FeedPostReplyRef>, embed?: Nullable<EmbedUnion>, createdAt?: Nullable<string>, via?: Nullable<string>, mochottLongPost?: Nullable<RepoStrongRef>): FeedPostRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get text(): string;
    set text(value: string);
    get langs(): Nullable<KtList<string>>;
    set langs(value: Nullable<KtList<string>>);
    get labels(): Nullable<LabelDefsSelfLabels>;
    set labels(value: Nullable<LabelDefsSelfLabels>);
    get facets(): Nullable<KtList<RichtextFacet>>;
    set facets(value: Nullable<KtList<RichtextFacet>>);
    get reply(): Nullable<FeedPostReplyRef>;
    set reply(value: Nullable<FeedPostReplyRef>);
    get embed(): Nullable<EmbedUnion>;
    set embed(value: Nullable<EmbedUnion>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get via(): Nullable<string>;
    set via(value: Nullable<string>);
    get mochottLongPost(): Nullable<RepoStrongRef>;
    set mochottLongPost(value: Nullable<RepoStrongRef>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedPostRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostRequest;
    }
}
export declare class FeedPostResponse extends RepoCreateRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace FeedPostResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostResponse;
    }
}
export declare class FeedPostgateRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, createdAt?: Nullable<string>, post?: string, detachedEmbeddingUris?: Nullable<KtList<string>>, embeddingRules?: Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>);
    toMap(): KtMap<string, any>;
    toPostgate(): FeedPostgate;
    copy(auth?: AuthProvider, createdAt?: Nullable<string>, post?: string, detachedEmbeddingUris?: Nullable<KtList<string>>, embeddingRules?: Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>): FeedPostgateRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get post(): string;
    set post(value: string);
    get detachedEmbeddingUris(): Nullable<KtList<string>>;
    set detachedEmbeddingUris(value: Nullable<KtList<string>>);
    get embeddingRules(): Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>;
    set embeddingRules(value: Nullable<KtList<FeedPostgateEmbeddingRulesUnion>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedPostgateRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostgateRequest;
    }
}
export declare class FeedPostgateResponse extends RepoCreateRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace FeedPostgateResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedPostgateResponse;
    }
}
export declare class FeedRepostRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>);
    toMap(): KtMap<string, any>;
    toRepost(): FeedRepost;
    copy(auth?: AuthProvider, subject?: Nullable<RepoStrongRef>, createdAt?: Nullable<string>, via?: Nullable<RepoStrongRef>): FeedRepostRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get subject(): Nullable<RepoStrongRef>;
    set subject(value: Nullable<RepoStrongRef>);
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get via(): Nullable<RepoStrongRef>;
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedRepostRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedRepostRequest;
    }
}
export declare class FeedRepostResponse extends RepoCreateRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace FeedRepostResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedRepostResponse;
    }
}
export declare class FeedSearchPostsRequest extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, q: string, sort?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    copy(auth?: AuthProvider, q?: string, sort?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedSearchPostsRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get q(): string;
    set q(value: string);
    get sort(): Nullable<string>;
    set sort(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedSearchPostsRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedSearchPostsRequest;
    }
}
export declare class FeedSearchPostsResponse {
    constructor(cursor?: Nullable<string>, hitsTotal?: Nullable<number>, posts?: KtList<FeedDefsPostView>);
    copy(cursor?: Nullable<string>, hitsTotal?: Nullable<number>, posts?: KtList<FeedDefsPostView>): FeedSearchPostsResponse;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get hitsTotal(): Nullable<number>;
    set hitsTotal(value: Nullable<number>);
    get posts(): KtList<FeedDefsPostView>;
    set posts(value: KtList<FeedDefsPostView>);
}
export declare namespace FeedSearchPostsResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedSearchPostsResponse;
    }
}
export declare class FeedSearchPostsV2Request extends AuthRequest.$metadata$.constructor implements MapRequest {
    constructor(auth: AuthProvider, query?: Nullable<string>, sort?: Nullable<string>, authors?: Nullable<KtList<string>>, mentions?: Nullable<KtList<string>>, domains?: Nullable<KtList<string>>, urls?: Nullable<KtList<string>>, embeddedAtUris?: Nullable<KtList<string>>, hashtags?: Nullable<KtList<string>>, excludeAuthors?: Nullable<KtList<string>>, excludeMentions?: Nullable<KtList<string>>, excludeDomains?: Nullable<KtList<string>>, excludeUrls?: Nullable<KtList<string>>, excludeEmbeddedAtUris?: Nullable<KtList<string>>, excludeHashtags?: Nullable<KtList<string>>, since?: Nullable<string>, until?: Nullable<string>, allTime?: Nullable<boolean>, languages?: Nullable<KtList<string>>, excludeLanguages?: Nullable<KtList<string>>, hasMedia?: Nullable<boolean>, hasVideo?: Nullable<boolean>, replyParentUri?: Nullable<string>, threadRootUri?: Nullable<string>, excludeReplies?: Nullable<boolean>, repliesOnly?: Nullable<boolean>, following?: Nullable<boolean>, queryLanguage?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>);
    toMap(): KtMap<string, any>;
    toListParams(): KtMap<string, KtList<string>>;
    copy(auth?: AuthProvider, query?: Nullable<string>, sort?: Nullable<string>, authors?: Nullable<KtList<string>>, mentions?: Nullable<KtList<string>>, domains?: Nullable<KtList<string>>, urls?: Nullable<KtList<string>>, embeddedAtUris?: Nullable<KtList<string>>, hashtags?: Nullable<KtList<string>>, excludeAuthors?: Nullable<KtList<string>>, excludeMentions?: Nullable<KtList<string>>, excludeDomains?: Nullable<KtList<string>>, excludeUrls?: Nullable<KtList<string>>, excludeEmbeddedAtUris?: Nullable<KtList<string>>, excludeHashtags?: Nullable<KtList<string>>, since?: Nullable<string>, until?: Nullable<string>, allTime?: Nullable<boolean>, languages?: Nullable<KtList<string>>, excludeLanguages?: Nullable<KtList<string>>, hasMedia?: Nullable<boolean>, hasVideo?: Nullable<boolean>, replyParentUri?: Nullable<string>, threadRootUri?: Nullable<string>, excludeReplies?: Nullable<boolean>, repliesOnly?: Nullable<boolean>, following?: Nullable<boolean>, queryLanguage?: Nullable<string>, limit?: Nullable<number>, cursor?: Nullable<string>): FeedSearchPostsV2Request;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get query(): Nullable<string>;
    set query(value: Nullable<string>);
    get sort(): Nullable<string>;
    set sort(value: Nullable<string>);
    get authors(): Nullable<KtList<string>>;
    set authors(value: Nullable<KtList<string>>);
    get mentions(): Nullable<KtList<string>>;
    set mentions(value: Nullable<KtList<string>>);
    get domains(): Nullable<KtList<string>>;
    set domains(value: Nullable<KtList<string>>);
    get urls(): Nullable<KtList<string>>;
    set urls(value: Nullable<KtList<string>>);
    get embeddedAtUris(): Nullable<KtList<string>>;
    set embeddedAtUris(value: Nullable<KtList<string>>);
    get hashtags(): Nullable<KtList<string>>;
    set hashtags(value: Nullable<KtList<string>>);
    get excludeAuthors(): Nullable<KtList<string>>;
    set excludeAuthors(value: Nullable<KtList<string>>);
    get excludeMentions(): Nullable<KtList<string>>;
    set excludeMentions(value: Nullable<KtList<string>>);
    get excludeDomains(): Nullable<KtList<string>>;
    set excludeDomains(value: Nullable<KtList<string>>);
    get excludeUrls(): Nullable<KtList<string>>;
    set excludeUrls(value: Nullable<KtList<string>>);
    get excludeEmbeddedAtUris(): Nullable<KtList<string>>;
    set excludeEmbeddedAtUris(value: Nullable<KtList<string>>);
    get excludeHashtags(): Nullable<KtList<string>>;
    set excludeHashtags(value: Nullable<KtList<string>>);
    get since(): Nullable<string>;
    set since(value: Nullable<string>);
    get until(): Nullable<string>;
    set until(value: Nullable<string>);
    get allTime(): Nullable<boolean>;
    set allTime(value: Nullable<boolean>);
    get languages(): Nullable<KtList<string>>;
    set languages(value: Nullable<KtList<string>>);
    get excludeLanguages(): Nullable<KtList<string>>;
    set excludeLanguages(value: Nullable<KtList<string>>);
    get hasMedia(): Nullable<boolean>;
    set hasMedia(value: Nullable<boolean>);
    get hasVideo(): Nullable<boolean>;
    set hasVideo(value: Nullable<boolean>);
    get replyParentUri(): Nullable<string>;
    set replyParentUri(value: Nullable<string>);
    get threadRootUri(): Nullable<string>;
    set threadRootUri(value: Nullable<string>);
    get excludeReplies(): Nullable<boolean>;
    set excludeReplies(value: Nullable<boolean>);
    get repliesOnly(): Nullable<boolean>;
    set repliesOnly(value: Nullable<boolean>);
    get following(): Nullable<boolean>;
    set following(value: Nullable<boolean>);
    get queryLanguage(): Nullable<string>;
    set queryLanguage(value: Nullable<string>);
    get limit(): Nullable<number>;
    set limit(value: Nullable<number>);
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedSearchPostsV2Request {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedSearchPostsV2Request;
    }
}
export declare class FeedSearchPostsV2Response {
    constructor(cursor?: Nullable<string>, hitsTotal?: Nullable<number>, posts?: KtList<FeedDefsPostView>, detectedQueryLanguages?: Nullable<KtList<string>>);
    copy(cursor?: Nullable<string>, hitsTotal?: Nullable<number>, posts?: KtList<FeedDefsPostView>, detectedQueryLanguages?: Nullable<KtList<string>>): FeedSearchPostsV2Response;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get cursor(): Nullable<string>;
    set cursor(value: Nullable<string>);
    get hitsTotal(): Nullable<number>;
    set hitsTotal(value: Nullable<number>);
    get posts(): KtList<FeedDefsPostView>;
    set posts(value: KtList<FeedDefsPostView>);
    get detectedQueryLanguages(): Nullable<KtList<string>>;
    set detectedQueryLanguages(value: Nullable<KtList<string>>);
}
export declare namespace FeedSearchPostsV2Response {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedSearchPostsV2Response;
    }
}
export declare class FeedThreadgateRequest extends AuthRequest.$metadata$.constructor implements MapRequest, RecordRequest {
    constructor(auth: AuthProvider, createdAt?: Nullable<string>, post?: string, allow?: Nullable<KtList<FeedThreadgateAllowUnion>>);
    toMap(): KtMap<string, any>;
    toThreadgate(): FeedThreadgate;
    copy(auth?: AuthProvider, createdAt?: Nullable<string>, post?: string, allow?: Nullable<KtList<FeedThreadgateAllowUnion>>): FeedThreadgateRequest;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get auth(): AuthProvider;
    get createdAt(): Nullable<string>;
    set createdAt(value: Nullable<string>);
    get post(): string;
    set post(value: string);
    get allow(): Nullable<KtList<FeedThreadgateAllowUnion>>;
    set allow(value: Nullable<KtList<FeedThreadgateAllowUnion>>);
    toMappedJson(): string;
    addParam(_this_: KtMutableMap<string, any>, key: string, value: Nullable<any>): void;
    readonly __doNotUseOrImplementIt: RecordRequest["__doNotUseOrImplementIt"] & MapRequest["__doNotUseOrImplementIt"];
}
export declare namespace FeedThreadgateRequest {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateRequest;
    }
}
export declare class FeedThreadgateResponse extends RepoCreateRecordResponse.$metadata$.constructor {
    constructor();
}
export declare namespace FeedThreadgateResponse {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => FeedThreadgateResponse;
    }
}
export declare abstract class ConvoDefsConvoKindUnion {
    constructor();
    abstract get type(): string;
    get asGroupConvo(): Nullable<ConvoDefsGroupConvo>;
    get asDirectConvo(): Nullable<ConvoDefsDirectConvo>;
}
export declare namespace ConvoDefsConvoKindUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsConvoKindUnion;
    }
}
export declare class ConvoDefsConvoView {
    constructor(id: string, rev: string, members: KtList<ChatActorDefsProfileViewBasic>, lastMessage?: Nullable<ConvoDefsMessageUnion>, lastReaction?: Nullable<ConvoDefsMessageAndReactionView>, muted?: boolean, status?: Nullable<string>, kind?: Nullable<ConvoDefsConvoKindUnion>, unreadCount?: number);
    copy(id?: string, rev?: string, members?: KtList<ChatActorDefsProfileViewBasic>, lastMessage?: Nullable<ConvoDefsMessageUnion>, lastReaction?: Nullable<ConvoDefsMessageAndReactionView>, muted?: boolean, status?: Nullable<string>, kind?: Nullable<ConvoDefsConvoKindUnion>, unreadCount?: number): ConvoDefsConvoView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get id(): string;
    get rev(): string;
    get members(): KtList<ChatActorDefsProfileViewBasic>;
    get lastMessage(): Nullable<ConvoDefsMessageUnion>;
    get lastReaction(): Nullable<ConvoDefsMessageAndReactionView>;
    get muted(): boolean;
    get status(): Nullable<string>;
    get kind(): Nullable<ConvoDefsConvoKindUnion>;
    get unreadCount(): number;
}
export declare namespace ConvoDefsConvoView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsConvoView;
    }
}
export declare class ConvoDefsDeletedMessageView extends ConvoDefsMessageUnion.$metadata$.constructor {
    constructor(type: string | undefined, id: string, rev: string, sender: ConvoDefsMessageViewSender, sentAt: string);
    copy(type?: string, id?: string, rev?: string, sender?: ConvoDefsMessageViewSender, sentAt?: string): ConvoDefsDeletedMessageView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get id(): string;
    set id(value: string);
    get rev(): string;
    set rev(value: string);
    get sender(): ConvoDefsMessageViewSender;
    set sender(value: ConvoDefsMessageViewSender);
    get sentAt(): string;
    set sentAt(value: string);
}
export declare namespace ConvoDefsDeletedMessageView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsDeletedMessageView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsDirectConvo extends ConvoDefsConvoKindUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ConvoDefsDirectConvo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ConvoDefsDirectConvo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsDirectConvo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsGroupConvo extends ConvoDefsConvoKindUnion.$metadata$.constructor {
    constructor(type: string | undefined, createdAt: string, lockStatus: string, lockStatusModerationOverride: boolean, memberCount: number, memberLimit: number, name: string, joinLink?: Nullable<GroupDefsJoinLinkView>, joinRequestCount?: Nullable<number>, unreadJoinRequestCount?: Nullable<number>);
    copy(type?: string, createdAt?: string, lockStatus?: string, lockStatusModerationOverride?: boolean, memberCount?: number, memberLimit?: number, name?: string, joinLink?: Nullable<GroupDefsJoinLinkView>, joinRequestCount?: Nullable<number>, unreadJoinRequestCount?: Nullable<number>): ConvoDefsGroupConvo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get createdAt(): string;
    get lockStatus(): string;
    get lockStatusModerationOverride(): boolean;
    get memberCount(): number;
    get memberLimit(): number;
    get name(): string;
    get joinLink(): Nullable<GroupDefsJoinLinkView>;
    get joinRequestCount(): Nullable<number>;
    get unreadJoinRequestCount(): Nullable<number>;
}
export declare namespace ConvoDefsGroupConvo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsGroupConvo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogAddReaction extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string, message: ConvoDefsMessageUnion, reaction: ConvoDefsReactionView);
    copy(type?: string, rev?: string, convoId?: string, message?: ConvoDefsMessageUnion, reaction?: ConvoDefsReactionView): ConvoDefsLogAddReaction;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get rev(): string;
    get convoId(): string;
    get message(): ConvoDefsMessageUnion;
    get reaction(): ConvoDefsReactionView;
}
export declare namespace ConvoDefsLogAddReaction {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogAddReaction;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogBeginConvo extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string);
    copy(type?: string, rev?: string, convoId?: string): ConvoDefsLogBeginConvo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get rev(): string;
    set rev(value: string);
    get convoId(): string;
    set convoId(value: string);
}
export declare namespace ConvoDefsLogBeginConvo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogBeginConvo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogCreateMessage extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string, message: ConvoDefsMessageUnion);
    copy(type?: string, rev?: string, convoId?: string, message?: ConvoDefsMessageUnion): ConvoDefsLogCreateMessage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get rev(): string;
    set rev(value: string);
    get convoId(): string;
    set convoId(value: string);
    get message(): ConvoDefsMessageUnion;
    set message(value: ConvoDefsMessageUnion);
}
export declare namespace ConvoDefsLogCreateMessage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogCreateMessage;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogDeleteMessage extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string, message: ConvoDefsMessageUnion);
    copy(type?: string, rev?: string, convoId?: string, message?: ConvoDefsMessageUnion): ConvoDefsLogDeleteMessage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get rev(): string;
    set rev(value: string);
    get convoId(): string;
    set convoId(value: string);
    get message(): ConvoDefsMessageUnion;
    set message(value: ConvoDefsMessageUnion);
}
export declare namespace ConvoDefsLogDeleteMessage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogDeleteMessage;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogLeaveConvo extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string);
    copy(type?: string, rev?: string, convoId?: string): ConvoDefsLogLeaveConvo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get rev(): string;
    set rev(value: string);
    get convoId(): string;
    set convoId(value: string);
}
export declare namespace ConvoDefsLogLeaveConvo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogLeaveConvo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogReadMessage extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string, message: ConvoDefsMessageUnion);
    copy(type?: string, rev?: string, convoId?: string, message?: ConvoDefsMessageUnion): ConvoDefsLogReadMessage;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    set type(value: string);
    get rev(): string;
    set rev(value: string);
    get convoId(): string;
    set convoId(value: string);
    get message(): ConvoDefsMessageUnion;
    set message(value: ConvoDefsMessageUnion);
}
export declare namespace ConvoDefsLogReadMessage {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogReadMessage;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsLogRemoveReaction extends ConvoDefsLogUnion.$metadata$.constructor {
    constructor(type: string | undefined, rev: string, convoId: string, message: ConvoDefsMessageUnion, reaction: ConvoDefsReactionView);
    copy(type?: string, rev?: string, convoId?: string, message?: ConvoDefsMessageUnion, reaction?: ConvoDefsReactionView): ConvoDefsLogRemoveReaction;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get rev(): string;
    get convoId(): string;
    get message(): ConvoDefsMessageUnion;
    get reaction(): ConvoDefsReactionView;
}
export declare namespace ConvoDefsLogRemoveReaction {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogRemoveReaction;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class ConvoDefsLogUnion {
    constructor();
    abstract get type(): string;
    get asBeginConvo(): Nullable<ConvoDefsLogBeginConvo>;
    get asLeaveConvo(): Nullable<ConvoDefsLogLeaveConvo>;
    get asCreateMessage(): Nullable<ConvoDefsLogCreateMessage>;
    get asDeleteMessage(): Nullable<ConvoDefsLogDeleteMessage>;
    get asReadMessage(): Nullable<ConvoDefsLogReadMessage>;
    get asAddReaction(): Nullable<ConvoDefsLogAddReaction>;
    get asRemoveReaction(): Nullable<ConvoDefsLogRemoveReaction>;
}
export declare namespace ConvoDefsLogUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsLogUnion;
    }
}
export declare class ConvoDefsMessageAndReactionView {
    constructor(type: string | undefined, message: ConvoDefsMessageView, reaction: ConvoDefsReactionView);
    copy(type?: string, message?: ConvoDefsMessageView, reaction?: ConvoDefsReactionView): ConvoDefsMessageAndReactionView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get message(): ConvoDefsMessageView;
    get reaction(): ConvoDefsReactionView;
}
export declare namespace ConvoDefsMessageAndReactionView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsMessageAndReactionView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsMessageInput {
    constructor(text: string, facets?: Nullable<KtList<RichtextFacet>>, embed?: Nullable<EmbedUnion>, replyTo?: Nullable<ConvoDefsReplyRef>);
    copy(text?: string, facets?: Nullable<KtList<RichtextFacet>>, embed?: Nullable<EmbedUnion>, replyTo?: Nullable<ConvoDefsReplyRef>): ConvoDefsMessageInput;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get text(): string;
    set text(value: string);
    get facets(): Nullable<KtList<RichtextFacet>>;
    set facets(value: Nullable<KtList<RichtextFacet>>);
    get embed(): Nullable<EmbedUnion>;
    set embed(value: Nullable<EmbedUnion>);
    get replyTo(): Nullable<ConvoDefsReplyRef>;
    set replyTo(value: Nullable<ConvoDefsReplyRef>);
}
export declare namespace ConvoDefsMessageInput {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsMessageInput;
    }
}
export declare abstract class ConvoDefsMessageUnion {
    constructor();
    abstract get type(): string;
    get asMessageView(): Nullable<ConvoDefsMessageView>;
    get asDeletedMessageView(): Nullable<ConvoDefsDeletedMessageView>;
    get asSystemMessageView(): Nullable<ConvoDefsSystemMessageView>;
}
export declare namespace ConvoDefsMessageUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsMessageUnion;
    }
}
export declare class ConvoDefsMessageView extends ConvoDefsMessageUnion.$metadata$.constructor {
    constructor(type: string | undefined, id: string, rev: string, text: string, facets: Nullable<KtList<RichtextFacet>> | undefined, embed: Nullable<RecordUnion> | undefined, reactions: KtList<ConvoDefsReactionView> | undefined, sender: ConvoDefsMessageViewSender, sentAt: string, replyTo?: Nullable<ConvoDefsMessageUnion>);
    copy(type?: string, id?: string, rev?: string, text?: string, facets?: Nullable<KtList<RichtextFacet>>, embed?: Nullable<RecordUnion>, reactions?: KtList<ConvoDefsReactionView>, sender?: ConvoDefsMessageViewSender, sentAt?: string, replyTo?: Nullable<ConvoDefsMessageUnion>): ConvoDefsMessageView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get id(): string;
    get rev(): string;
    get text(): string;
    get facets(): Nullable<KtList<RichtextFacet>>;
    get embed(): Nullable<RecordUnion>;
    get reactions(): KtList<ConvoDefsReactionView>;
    get sender(): ConvoDefsMessageViewSender;
    get sentAt(): string;
    get replyTo(): Nullable<ConvoDefsMessageUnion>;
}
export declare namespace ConvoDefsMessageView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsMessageView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsMessageViewSender {
    constructor(did: string);
    copy(did?: string): ConvoDefsMessageViewSender;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
    set did(value: string);
}
export declare namespace ConvoDefsMessageViewSender {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsMessageViewSender;
    }
}
export declare class ConvoDefsReactionView {
    constructor(value: string, sender: ConvoDefsReactionViewSender, createdAt: string);
    copy(value?: string, sender?: ConvoDefsReactionViewSender, createdAt?: string): ConvoDefsReactionView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get value(): string;
    get sender(): ConvoDefsReactionViewSender;
    get createdAt(): string;
}
export declare namespace ConvoDefsReactionView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsReactionView;
    }
}
export declare class ConvoDefsReactionViewSender {
    constructor(did: string);
    copy(did?: string): ConvoDefsReactionViewSender;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
}
export declare namespace ConvoDefsReactionViewSender {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsReactionViewSender;
    }
}
export declare class ConvoDefsReplyRef {
    constructor(messageId: string);
    copy(messageId?: string): ConvoDefsReplyRef;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get messageId(): string;
}
export declare namespace ConvoDefsReplyRef {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsReplyRef;
    }
}
export declare class ConvoDefsSystemMessageDataAddMember extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, member: ConvoDefsSystemMessageReferredUser, role: string, addedBy: ConvoDefsSystemMessageReferredUser);
    copy(type?: string, member?: ConvoDefsSystemMessageReferredUser, role?: string, addedBy?: ConvoDefsSystemMessageReferredUser): ConvoDefsSystemMessageDataAddMember;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get member(): ConvoDefsSystemMessageReferredUser;
    get role(): string;
    get addedBy(): ConvoDefsSystemMessageReferredUser;
}
export declare namespace ConvoDefsSystemMessageDataAddMember {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataAddMember;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataCreateJoinLink extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ConvoDefsSystemMessageDataCreateJoinLink;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ConvoDefsSystemMessageDataCreateJoinLink {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataCreateJoinLink;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataDisableJoinLink extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ConvoDefsSystemMessageDataDisableJoinLink;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ConvoDefsSystemMessageDataDisableJoinLink {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataDisableJoinLink;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataEditGroup extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type?: string, oldName?: Nullable<string>, newName?: Nullable<string>);
    copy(type?: string, oldName?: Nullable<string>, newName?: Nullable<string>): ConvoDefsSystemMessageDataEditGroup;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get oldName(): Nullable<string>;
    get newName(): Nullable<string>;
}
export declare namespace ConvoDefsSystemMessageDataEditGroup {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataEditGroup;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataEditJoinLink extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ConvoDefsSystemMessageDataEditJoinLink;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ConvoDefsSystemMessageDataEditJoinLink {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataEditJoinLink;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataEnableJoinLink extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type?: string);
    copy(type?: string): ConvoDefsSystemMessageDataEnableJoinLink;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
}
export declare namespace ConvoDefsSystemMessageDataEnableJoinLink {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataEnableJoinLink;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataLockConvo extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, lockedBy: ConvoDefsSystemMessageReferredUser);
    copy(type?: string, lockedBy?: ConvoDefsSystemMessageReferredUser): ConvoDefsSystemMessageDataLockConvo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get lockedBy(): ConvoDefsSystemMessageReferredUser;
}
export declare namespace ConvoDefsSystemMessageDataLockConvo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataLockConvo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataLockConvoPermanently extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, lockedBy: ConvoDefsSystemMessageReferredUser);
    copy(type?: string, lockedBy?: ConvoDefsSystemMessageReferredUser): ConvoDefsSystemMessageDataLockConvoPermanently;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get lockedBy(): ConvoDefsSystemMessageReferredUser;
}
export declare namespace ConvoDefsSystemMessageDataLockConvoPermanently {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataLockConvoPermanently;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataMemberJoin extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, member: ConvoDefsSystemMessageReferredUser, role: string, approvedBy?: Nullable<ConvoDefsSystemMessageReferredUser>);
    copy(type?: string, member?: ConvoDefsSystemMessageReferredUser, role?: string, approvedBy?: Nullable<ConvoDefsSystemMessageReferredUser>): ConvoDefsSystemMessageDataMemberJoin;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get member(): ConvoDefsSystemMessageReferredUser;
    get role(): string;
    get approvedBy(): Nullable<ConvoDefsSystemMessageReferredUser>;
}
export declare namespace ConvoDefsSystemMessageDataMemberJoin {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataMemberJoin;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataMemberLeave extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, member: ConvoDefsSystemMessageReferredUser);
    copy(type?: string, member?: ConvoDefsSystemMessageReferredUser): ConvoDefsSystemMessageDataMemberLeave;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get member(): ConvoDefsSystemMessageReferredUser;
}
export declare namespace ConvoDefsSystemMessageDataMemberLeave {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataMemberLeave;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageDataRemoveMember extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, member: ConvoDefsSystemMessageReferredUser, removedBy: ConvoDefsSystemMessageReferredUser);
    copy(type?: string, member?: ConvoDefsSystemMessageReferredUser, removedBy?: ConvoDefsSystemMessageReferredUser): ConvoDefsSystemMessageDataRemoveMember;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get member(): ConvoDefsSystemMessageReferredUser;
    get removedBy(): ConvoDefsSystemMessageReferredUser;
}
export declare namespace ConvoDefsSystemMessageDataRemoveMember {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataRemoveMember;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare abstract class ConvoDefsSystemMessageDataUnion {
    constructor();
    abstract get type(): string;
    get asAddMember(): Nullable<ConvoDefsSystemMessageDataAddMember>;
    get asRemoveMember(): Nullable<ConvoDefsSystemMessageDataRemoveMember>;
    get asMemberJoin(): Nullable<ConvoDefsSystemMessageDataMemberJoin>;
    get asMemberLeave(): Nullable<ConvoDefsSystemMessageDataMemberLeave>;
    get asLockConvo(): Nullable<ConvoDefsSystemMessageDataLockConvo>;
    get asUnlockConvo(): Nullable<ConvoDefsSystemMessageDataUnlockConvo>;
    get asLockConvoPermanently(): Nullable<ConvoDefsSystemMessageDataLockConvoPermanently>;
    get asEditGroup(): Nullable<ConvoDefsSystemMessageDataEditGroup>;
    get asCreateJoinLink(): Nullable<ConvoDefsSystemMessageDataCreateJoinLink>;
    get asEditJoinLink(): Nullable<ConvoDefsSystemMessageDataEditJoinLink>;
    get asEnableJoinLink(): Nullable<ConvoDefsSystemMessageDataEnableJoinLink>;
    get asDisableJoinLink(): Nullable<ConvoDefsSystemMessageDataDisableJoinLink>;
}
export declare namespace ConvoDefsSystemMessageDataUnion {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataUnion;
    }
}
export declare class ConvoDefsSystemMessageDataUnlockConvo extends ConvoDefsSystemMessageDataUnion.$metadata$.constructor {
    constructor(type: string | undefined, unlockedBy: ConvoDefsSystemMessageReferredUser);
    copy(type?: string, unlockedBy?: ConvoDefsSystemMessageReferredUser): ConvoDefsSystemMessageDataUnlockConvo;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get unlockedBy(): ConvoDefsSystemMessageReferredUser;
}
export declare namespace ConvoDefsSystemMessageDataUnlockConvo {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageDataUnlockConvo;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare class ConvoDefsSystemMessageReferredUser {
    constructor(did: string);
    copy(did?: string): ConvoDefsSystemMessageReferredUser;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get did(): string;
}
export declare namespace ConvoDefsSystemMessageReferredUser {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageReferredUser;
    }
}
export declare class ConvoDefsSystemMessageView extends ConvoDefsMessageUnion.$metadata$.constructor {
    constructor(type: string | undefined, id: string, rev: string, sentAt: string, data: ConvoDefsSystemMessageDataUnion);
    copy(type?: string, id?: string, rev?: string, sentAt?: string, data?: ConvoDefsSystemMessageDataUnion): ConvoDefsSystemMessageView;
    equals(other: Nullable<any>): boolean;
    hashCode(): number;
    toString(): string;
    get type(): string;
    get id(): string;
    get rev(): string;
    get sentAt(): string;
    get data(): ConvoDefsSystemMessageDataUnion;
}
export declare namespace ConvoDefsSystemMessageView {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => ConvoDefsSystemMessageView;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                get TYPE(): string;
                private constructor();
            }
        }
    }
}
export declare interface IdentityResource {
    resolveHandle(request: IdentityResolveHandleRequest): Promise<Response<IdentityResolveHandleResponse>>;
    updateHandle(): void;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.com.atproto.IdentityResource": unique symbol;
    };
}
export declare interface ModerationResource {
    createReport(request: ModerationCreateReportRequest): Promise<Response<ModerationCreateReportResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.com.atproto.ModerationResource": unique symbol;
    };
}
export declare interface RepoResource {
    applyWrites(request: RepoApplyWritesRequest): Promise<Response<RepoApplyWritesResponse>>;
    createRecord(request: RepoCreateRecordRequest): Promise<Response<RepoCreateRecordResponse>>;
    deleteRecord(request: RepoDeleteRecordRequest): Promise<ResponseUnit>;
    describeRepo(request: RepoDescribeRepoRequest): Promise<Response<RepoDescribeRepoResponse>>;
    getRecord(request: RepoGetRecordRequest): Promise<Response<RepoGetRecordResponse>>;
    getRawRecord(request: RepoGetRecordRequest): Promise<Response<RepoGetRawRecordResponse>>;
    listRecords(request: RepoListRecordsRequest): Promise<Response<RepoListRecordsResponse>>;
    putRecord(request: RepoPutRecordRequest): Promise<Response<RepoPutRecordResponse>>;
    putRawRecord(request: RepoPutRawRecordRequest): Promise<Response<RepoPutRecordResponse>>;
    uploadBlob(request: RepoUploadBlobRequest): Promise<Response<RepoUploadBlobResponse>>;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.com.atproto.RepoResource": unique symbol;
    };
}
export declare interface ServerResource {
    createAccount(): void;
    createInviteCode(): void;
    createSession(request: ServerCreateSessionRequest): Promise<Response<ServerCreateSessionResponse>>;
    deleteAccount(): void;
    deleteSession(request: AuthRequest): Promise<ResponseUnit>;
    describeServer(): void;
    getServiceAuth(request: ServerGetServiceAuthRequest): Promise<Response<ServerGetServiceAuthResponse>>;
    getSession(request: AuthRequest): Promise<Response<ServerGetSessionResponse>>;
    refreshSession(request: AuthRequest): Promise<Response<ServerRefreshSessionResponse>>;
    requestAccountDelete(): void;
    requestPasswordReset(): void;
    resetPassword(): void;
    readonly __doNotUseOrImplementIt: {
        readonly "work.socialhub.kbsky.api.com.atproto.ServerResource": unique symbol;
    };
}
export declare const initHook: {
    get(): any;
};
export declare class BskyFactory {
    constructor();
    stream(apiUri: string, streamUri: string): ATProtocolStream;
    bluesky(uri: string): Bluesky;
    atproto(uri: string): ATProtocol;
    plc(): PLCDirectory;
    plcFromUri(uri: string): PLCDirectory;
}
export declare namespace BskyFactory {
    /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
    namespace $metadata$ {
        const constructor: abstract new () => BskyFactory;
    }
    abstract class Companion extends KtSingleton<Companion.$metadata$.constructor>() {
        private constructor();
    }
    namespace Companion {
        /** @deprecated $metadata$ is used for internal purposes, please don't use it in your code, because it can be removed at any moment */
        namespace $metadata$ {
            abstract class constructor {
                getPLCDirectoryFactory(): typeof PLCDirectoryFactory.$metadata$.type;
                getATProtocolStreamFactory(): typeof ATProtocolStreamFactory.$metadata$.type;
                getATProtocolFactory(): typeof ATProtocolFactory.$metadata$.type;
                getBlueskyFactory(): typeof BlueskyFactory.$metadata$.type;
                getATProtocolTypes(): any/* typeof ATProtocolTypes.$metadata$.type */;
                getBlueSkyTypes(): any/* typeof BlueskyTypes.$metadata$.type */;
                private constructor();
            }
        }
    }
}