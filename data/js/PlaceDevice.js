const __vite__mapDeps = () => [];
import {
    h as e
} from "./_index.js";
import {
    t,
    y as n
} from "./stores-2.js";
import {
    t as r
} from "./FetchScene.js";
import {
    r as i
} from "./isModeType.js";
import {
    a,
    n as o
} from "./ExistingDeviceAddingActionUtils.js";
import {
    n as s
} from "./TutorialConsts.js";
import {
    t as c
} from "./WireBatcher.js";
import {
    t as l
} from "./FetchDeviceOptionById.js";
import {
    t as u
} from "./canEditOnMap.js";
import {
    t as d
} from "./GetAddingDeviceTypeMemoryCost.js";
var f = [s.airVent, s.cameraSize, s.music, s.guiDevice, s.gimkitLiveQuestion, s.classDesigner, s.cameraPoint, s.teamSettings, s.movementZone],
    p = e => e.placeInstantly ? !0 : f.includes(e.deviceOption.id),
    m = () => {
        let e = t.memorySystem;
        --e.counters.wires, e.usedMemoryCost -= t.memorySystem.costs.wire
    },
    h = e => {
        t.world.wires.wires.has(e) && m(), c.cancel(e), t.world.wires.wires.delete(e), r().worldManager.wires.deleteWire(e)
    },
    g = new class {
        constructor() {
            this.timeBetweenCallsMs = 50, this.budgetPerBatchMs = 16, this.waitingToRun = !1, this.started = !1, this.needsPriorityUpdate = !1, this.items = [], this.nextOrder = 0, this.needsSort = !1, this.itemsById = new Map, this.cancel = e => {
                if (!this.itemsById.has(e)) return;
                let t = this.itemsById.get(e),
                    n = this.items.indexOf(t);
                this.items.splice(n, 1), this.itemsById.delete(e)
            }, this.addItem = (e, t, n, r, i = !1) => {
                this.cancel(t);
                let a = this.calculateDevicePriority(n, r),
                    o = {
                        cb: e,
                        order: this.nextOrder++,
                        priority: a,
                        id: t,
                        deviceX: n,
                        deviceY: r
                    };
                return this.items.push(o), this.itemsById.set(t, o), this.needsSort = !0, this.started && !this.waitingToRun && (this.waitingToRun = !0, this.timeoutId = window.setTimeout(() => {
                    this.waitingToRun = !1, this.checkToRun()
                }, 0)), o
            }, this.clear = () => {
                this.started = !1, this.items = [], this.itemsById.clear(), this.needsPriorityUpdate = !1, this.needsSort = !1, this.nextOrder = 0, clearTimeout(this.timeoutId), this.waitingToRun = !1
            }, this.checkToRun = () => {
                if (!this.started || this.waitingToRun || !this.items.length) return;
                this.waitingToRun = !0;
                let e = performance.now();
                for (; this.started && this.items.length > 0 && performance.now() - e < this.budgetPerBatchMs;) {
                    this.needsPriorityUpdate && (this.items.forEach(e => {
                        e.priority = this.calculateDevicePriority(e.deviceX, e.deviceY)
                    }), this.needsPriorityUpdate = !1, this.needsSort = !0), this.needsSort && (this.items.sort((e, t) => t.priority - e.priority || t.order - e.order), this.needsSort = !1);
                    let e = this.items.pop();
                    this.itemsById.delete(e.id), e.cb()
                }
                this.started && this.items.length ? this.timeoutId = window.setTimeout(() => {
                    this.waitingToRun = !1, this.checkToRun()
                }, this.timeBetweenCallsMs) : this.waitingToRun = !1
            }, this.calculateDevicePriority = (e, t) => {
                let n = r().cameras.main.worldView;
                return Phaser.Math.Distance.BetweenPointsSquared({
                    x: n.centerX,
                    y: n.centerY
                }, {
                    x: e,
                    y: t
                })
            }, this.markNeedsPriorityUpdate = () => {
                this.needsPriorityUpdate = !0
            }, this.start = () => {
                this.started || (this.started = !0, this.checkToRun())
            }
        }
    },
    _ = () => g,
    v = e => Array.from(t.world.wires.wires.keys()).filter(t => t.startsWith(e) || t.endsWith(e)).map(e => t.world.wires.wires.get(e)),
    y = e => {
        let n = i(e.deviceId);
        if (!n) return 0;
        let r = l(n.deviceOption.id);
        if (!r) return 0;
        let a = r.initialMemoryCost ?? t.memorySystem.costs.deviceInitialDefault,
            o = r.subsequentMemoryCost ?? t.memorySystem.costs.deviceSubsequentDefault;
        return (t.memorySystem.counters.devices.get(r.id) ?? 0) > 1 ? o : a
    },
    b = e => {
        let n = i(e.deviceId);
        if (!n) return;
        let r = n.deviceOption.id,
            a = t.memorySystem,
            o = a.counters.devices.get(r) ?? 0;
        if (!o) return;
        let s = y(e);
        a.counters.devices.set(r, o - 1), a.usedMemoryCost -= s
    },
    x = e => {
        let n = e.destroyOptions,
            i = {
                isBeingReplaced: (n == null ? void 0 : n.isBeingReplaced) ?? !1
            };
        _().cancel(e.id), r().worldManager.devices.removeDeviceById(e.id, i), t.world.devices.devices.has(e.id) && (t.world.devices.devices.get(e.id).isPreview || i.isBeingReplaced || b({
            deviceId: e.id
        })), t.world.devices.devices.delete(e.id), n != null && n.isBeingReplaced || v(e.id).forEach(e => {
            h(e.id)
        }), e.onRemove && e.onRemove()
    },
    S = e => {
        let n = new e.deviceClass(e);
        return n ? (n.onUpdate && r().worldManager.devices.devicesToUpdate.add(n), n.onPhysicsStep && r().worldManager.devices.devicesToUpdateOnPhysicsStep.add(n), t.me.deviceUI.desiredOpenDeviceId === e.id && n.openDeviceUI(), n) : null
    },
    C = class {
        constructor(e) {
            this.existsBeforeReconnect = !1, this.id = e.id, this.deviceOption = e.deviceOption, this.options = e.options, this.props = e.props, this.x = e.x, this.y = e.y, this.depth = e.depth, this.name = e.name, this.layerId = e.layerId, this.hooks = e.hooks, this.isPreview = e.isPreview
        }
    },
    w = new Map,
    T = (e, n) => {
        var r;
        let i = (r = t.world.devices.states.get(e)) == null ? void 0 : r.properties;
        if (i) return i;
        if (n) {
            let e = new Map;
            return Object.keys(n).forEach(t => {
                e.set(t, n[t])
            }), e
        }
        return w
    },
    E = e => {
        let t = {};
        return e.forEach((e, n) => {
            t[n] = e
        }), t
    },
    D = () => t.me.currentAction === n.editingDevice && t.me.editing.device.visualEditing.active && u(),
    O = () => r().worldManager.devices.getDeviceById(t.me.editing.device.currentlyEditedDevice.id ?? ``),
    k = e => {
        if (!t.worldOptions.deviceOptions.find(t => e.deviceTypeId === t.id)) return;
        let n = t.memorySystem,
            r = d(e),
            i = n.counters.devices.get(e.deviceTypeId) ?? 0;
        n.counters.devices.set(e.deviceTypeId, i + 1), n.usedMemoryCost += r
    },
    A = {},
    j = e => A[e] !== void 0,
    M = e => A[e],
    N = (e, t) => {
        A[e] = t
    },
    P = async t => {
        switch (t) {
            case s.airVent:
                return await e(() => import(`./AirVentDevice.js`), __vite__mapDeps([]));
            case s.movementZone:
                return await e(() => import(`./MovementZoneDevice.js`), __vite__mapDeps([]));
            case s.bouncePad:
                return await e(() => import(`./BouncePadDevice.js`), __vite__mapDeps([]));
            case s.gravityZone:
                return await e(() => import(`./GravityZoneDevice.js`), __vite__mapDeps([]));
            case s.scriptRunner:
                return await e(() => import(`./ScriptRunnerDevice.js`), __vite__mapDeps([]));
            case s.rng:
                return await e(() => import(`./RNGDevice.js`), __vite__mapDeps([]));
            case s.editingAccessPoint:
                return await e(() => import(`./EditingAccessPointDevice.js`), __vite__mapDeps([]));
            case s.luckyBlock:
                return await e(() => import(`./LuckyBlockDevice.js`), __vite__mapDeps([]));
            case s.scalableShape:
                return await e(() => import(`./ScalableShapeDevice.js`), __vite__mapDeps([]));
            case s.jumpGranter:
                return await e(() => import(`./JumpGranterDevice.js`), __vite__mapDeps([]));
            case s.teamColorTilesManager:
                return await e(() => import(`./TeamColorTilesManagerDevice.js`), __vite__mapDeps([]));
            case s.chest:
                return await e(() => import(`./ChestDevice.js`), __vite__mapDeps([]));
            case s.changingBooth:
                return await e(() => import(`./ChangingBooth.js`), __vite__mapDeps([]));
            case s.popupListItem:
                return await e(() => import(`./PopupListItemDevice.js`), __vite__mapDeps([]));
            case s.gadgetModifier:
                return await e(() => import(`./GadgetModifierDevice.js`), __vite__mapDeps([]));
            case s.gadgetBlaster:
                return await e(() => import(`./GadgetBlasterDevice.js`), __vite__mapDeps([]));
            case s.zombieSpawnZone:
                return await e(() => import(`./ZombieSpawnZoneDevice.js`), __vite__mapDeps([]));
            case s.zombieWaveDesigner:
                return await e(() => import(`./ZombieWaveDesignerDevice.js`), __vite__mapDeps([]));
            case s.zombieDesigner:
                return await e(() => import(`./ZombieDesignerDevice.js`), __vite__mapDeps([]));
            case s.zombieInvasion:
                return await e(() => import(`./ZombieInvasionDevice.js`), __vite__mapDeps([]));
            case s.codeUI:
                return await e(() => import(`./CodeUIDevice.js`), __vite__mapDeps([]));
            case s.damager:
                return await e(() => import(`./DamagerDevice.js`), __vite__mapDeps([]));
            case s.cameraPoint:
                return await e(() => import(`./CameraPointDevice.js`), __vite__mapDeps([]));
            case s.blockingZone:
                return await e(() => import(`./BlockingZoneDevice.js`), __vite__mapDeps([]));
            case s.character:
                return await e(() => import(`./CharacterDevice.js`), __vite__mapDeps([]));
            case s.classDesigner:
                return await e(() => import(`./ClassDevice.js`), __vite__mapDeps([]));
            case s.backgroundTilesZone:
                return await e(() => import(`./BackgroundTilesZoneDevice.js`), __vite__mapDeps([]));
            case s.proceduralTerrainZoneZoneInstruction:
                return await e(() => import(`./ProceduralTerrainZoneInstructionDevice.js`), __vite__mapDeps([]));
            case s.proceduralTerrainZone:
                return await e(() => import(`./ProceduralTerrainZoneDevice.js`), __vite__mapDeps([]));
            case s.dialogueAction:
                return await e(() => import(`./DialogueActionDevice.js`), __vite__mapDeps([]));
            case s.dialogue:
                return await e(() => import(`./DialogueDevice.js`), __vite__mapDeps([]));
            case s.voiceLine:
                return await e(() => import(`./VoiceLineDevice.js`), __vite__mapDeps([]));
            case s.scorebar:
                return await e(() => import(`./ScorebarDevice.js`), __vite__mapDeps([]));
            case s.outline:
                return await e(() => import(`./OutlineDevice.js`), __vite__mapDeps([]));
            case s.ballZone:
                return await e(() => import(`./BallZoneDevice.js`), __vite__mapDeps([]));
            case s.ball:
                return await e(() => import(`./BallDevice.js`), __vite__mapDeps([]));
            case s.damageBoost:
                return await e(() => import(`./DamageBoostDevice.js`), __vite__mapDeps([]));
            case s.checkpoint:
                return await e(() => import(`./CheckpointDevice.js`), __vite__mapDeps([]));
            case s.playerPositionDetector:
                return await e(() => import(`./PlayerPositonDetectorDevice.js`), __vite__mapDeps([]));
            case s.captureFlagZone:
                return await e(() => import(`./CaptureFlagZoneDevice.js`), __vite__mapDeps([]));
            case s.checker:
                return await e(() => import(`./CheckerDevice.js`), __vite__mapDeps([]));
            case s.itemImage:
                return await e(() => import(`./ItemImageDevice.js`), __vite__mapDeps([]));
            case s.mood:
                return await e(() => import(`./MoodDevice.js`), __vite__mapDeps([]));
            case s.playerAppearanceModifier:
                return await e(() => import(`./PlayerAppearanceModifierDevice.js`), __vite__mapDeps([]));
            case s.waypoint:
                return await e(() => import(`./WaypointDevice.js`), __vite__mapDeps([]));
            case s.trigger:
                return await e(() => import(`./TriggerDevice.js`), __vite__mapDeps([]));
            case s.counter:
                return await e(() => import(`./CounterDevice.js`), __vite__mapDeps([]));
            case s.itemGranter:
                return await e(() => import(`./ItemGranterDevice.js`), __vite__mapDeps([]));
            case s.teleporter:
                return await e(() => import(`./TeleporterDevice.js`), __vite__mapDeps([]));
            case s.characterSpawnPad:
                return await e(() => import(`./CharacterSpawnPadDevice.js`), __vite__mapDeps([]));
            case s.textBillboard:
                return await e(() => import(`./TextBillboardDevice.js`), __vite__mapDeps([]));
            case s.prop:
                return await e(() => import(`./PropDevice.js`), __vite__mapDeps([]));
            case s.barrier:
                return await e(() => import(`./BarrierDevice.js`), __vite__mapDeps([]));
            case s.button:
                return await e(() => import(`./ButtonDevice.js`), __vite__mapDeps([]));
            case s.droppedItem:
                return await e(() => import(`./DroppedItemDevice.js`), __vite__mapDeps([]));
            case s.property:
                return await e(() => import(`./PropertyDevice.js`), __vite__mapDeps([]));
            case s.mapOptions:
                return await e(() => import(`./MapOptionsDevice.js`), __vite__mapDeps([]));
            case s.teamSettings:
                return await e(() => import(`./TeamSettingsDevice.js`), __vite__mapDeps([]));
            case s.imageBillboard:
                return await e(() => import(`./ImageBillboardDevice.js`), __vite__mapDeps([]));
            case s.gimkitLiveQuestion:
                return await e(() => import(`./GimkitLiveQuestionDevice.js`), __vite__mapDeps([]));
            case s.zone:
                return await e(() => import(`./ZoneDevice.js`), __vite__mapDeps([]));
            case s.textExplainer:
                return await e(() => import(`./TextExplainerDevice.js`), __vite__mapDeps([]));
            case s.relay:
                return await e(() => import(`./RelayDevice.js`), __vite__mapDeps([]));
            case s.cameraSize:
                return await e(() => import(`./CameraSizeDevice.js`), __vite__mapDeps([]));
            case s.music:
                return await e(() => import(`./MusicDevice.js`), __vite__mapDeps([]));
            case s.speed:
                return await e(() => import(`./SpeedDevice.js`), __vite__mapDeps([]));
            case s.soundEffect:
                return await e(() => import(`./SoundEffectDevice.js`), __vite__mapDeps([]));
            case s.inventoryItemManager:
                return await e(() => import(`./InventoryItemManagerDevice.js`), __vite__mapDeps([]));
            case s.guiDevice:
                return await e(() => import(`./GUIDevice.js`), __vite__mapDeps([]));
            case s.lifecycle:
                return await e(() => import(`./LifecycleDevice.js`), __vite__mapDeps([]));
            case s.endGame:
                return await e(() => import(`./EndGameDevice.js`), __vite__mapDeps([]));
            case s.countdown:
                return await e(() => import(`./CountdownDevice.js`), __vite__mapDeps([]));
            case s.shadow:
                return await e(() => import(`./ShadowDevice.js`), __vite__mapDeps([]));
            case s.characterProximity:
                return await e(() => import(`./CharacterProximityDevice.js`), __vite__mapDeps([]));
            case s.repeater:
                return await e(() => import(`./RepeaterDevice.js`), __vite__mapDeps([]));
            case s.teamSwitcher:
                return await e(() => import(`./TeamSwitcherDevice.js`), __vite__mapDeps([]));
            case s.notification:
                return await e(() => import(`./NotificationDevice.js`), __vite__mapDeps([]));
            case s.endOfGameWidget:
                return await e(() => import(`./EndOfGameWidgetDevice.js`), __vite__mapDeps([]));
            case s.vendingMachine:
                return await e(() => import(`./VendingMachineDevice.js`), __vite__mapDeps([]));
            case s.respawn:
                return await e(() => import(`./RespawnDevice.js`), __vite__mapDeps([]));
            case s.xp:
                return await e(() => import(`./XPDevice.js`), __vite__mapDeps([]));
            case s.flag:
                return await e(() => import(`./FlagDevice.js`), __vite__mapDeps([]));
            case s.assignmentCheckpoint:
                return await e(() => import(`./AssignmentCheckpointDevice.js`), __vite__mapDeps([]));
            case s.assignmentContext:
                return await e(() => import(`./AssignmentContextDevice.js`), __vite__mapDeps([]));
            case s.wireRepeater:
                return await e(() => import(`./WireRepeaterDevice.js`), __vite__mapDeps([]));
            case s.movementMeter:
                return await e(() => import(`./MovementMeterDevice.js`), __vite__mapDeps([]));
            case s.placedSticker:
                return await e(() => import(`./PlacedStickerDevice.js`), __vite__mapDeps([]));
            case s.craftingTable:
                return await e(() => import(`./CraftingTableDevice.js`), __vite__mapDeps([]));
            case s.craftingRecipe:
                return await e(() => import(`./CraftingRecipeDevice.js`), __vite__mapDeps([]));
            case s.startingInventory:
                return await e(() => import(`./StartingInventoryDevice.js`), __vite__mapDeps([]));
            case s.healthGranter:
                return await e(() => import(`./HealthGranterDevice.js`), __vite__mapDeps([]));
            case s.sentry:
                return await e(() => import(`./SentryDevice.js`), __vite__mapDeps([]));
            case s.knockoutManager:
                return await e(() => import(`./KnockoutMangerDevice.js`), __vite__mapDeps([]));
            case s.laserBeam:
                return await e(() => import(`./LaserBeamDevice.js`), __vite__mapDeps([]));
            case s.laserBeamManager:
                return await e(() => import(`./LaserBeamManagerDevice.js`), __vite__mapDeps([]));
            case s.cosmosModifier:
                return await e(() => import(`./CosmosModifierDevice.js`), __vite__mapDeps([]));
            case s.passwordLock:
                return await e(() => import(`./PasswordLockDevice.js`), __vite__mapDeps([]));
            case s.itemSpawner:
                return await e(() => import(`./ItemSpawnerDevice.js`), __vite__mapDeps([]));
            case s.tagZone:
                return await e(() => import(`./TagZoneDevice.js`), __vite__mapDeps([]));
            case s.achievement:
                return await e(() => import(`./AchievementDevice.js`), __vite__mapDeps([]))
        }
        throw Error(`Device type not found`)
    }, F = new Map, I = e => new Promise((t, n) => {
        let r = M(e);
        if (r) {
            t(r);
            return
        }
        let i = F.has(e);
        i || F.set(e, []), F.get(e).push({
            resolve: t,
            reject: n
        }), !i && z(e)
    }), L = e => {
        j(e) || F.has(e) || (F.set(e, [{
            resolve: () => !1,
            reject: () => !1
        }]), z(e))
    }, R = 3, z = (e, n = 1) => {
        P(e).then(t => {
            N(e, t.default), F.get(e).forEach(({
                resolve: e
            }) => e(t.default)), F.delete(e)
        }).catch(r => {
            n >= R ? (F.get(e).forEach(({
                reject: e
            }) => e(r)), F.delete(e), t.me.nonDismissMessage.title = `Something went wrong.`, t.me.nonDismissMessage.description = `Failed to dynamically load the ${e} device. Please refresh and try again.`, t.network.room && t.network.room.leave()) : z(e, n + 1)
        })
    }, B = new Set, V = new Set, H = e => {
        B.add(e)
    }, U = e => {
        B.delete(e), B.size === 0 && V.forEach(e => {
            var t;
            e.callback(), (t = e.options) != null && t.disposeAfterRun && V.delete(e)
        })
    }, W = (e, t) => {
        V.add({
            callback: e,
            options: t
        }), B.size === 0 && t != null && t.callImmediately && e()
    }, G = e => {
        H(e.id);
        let n = new C({
            id: e.id,
            deviceOption: e.deviceOption,
            options: e.options,
            hooks: e.hooks,
            props: e.state,
            x: e.x,
            y: e.y,
            depth: e.depth,
            layerId: e.layerId,
            name: e.name,
            isPreview: e.isPreview
        });
        !e.isPreview && !t.world.devices.devices.has(e.id) && k({
            deviceTypeId: e.deviceOption.id
        }), t.world.devices.devices.set(e.id, n), _().cancel(e.id);
        let r = t => {
                if (p(e) || e.placedByClient) {
                    let r = K(e, n, t);
                    n.layerId = r.layers.getLayer(), n.depth = r.layers.getDepth(), U(e.id)
                } else _().addItem(() => {
                    let r = K(e, n, t);
                    r && (n.layerId = r.layers.getLayer(), n.depth = r.layers.getDepth(), U(e.id))
                }, e.id, e.x, e.y, e.initial)
            },
            i = M(e.deviceOption.id);
        i ? r(i) : I(e.deviceOption.id).then(e => {
            r(e)
        }).catch(() => x({
            id: e.id
        }))
    }, K = (e, n, i) => {
        var s;
        let c = r().worldManager.devices.hasDevice(e.id),
            l = a() && e.id === o(),
            u = D() && e.id === ((s = O()) == null ? void 0 : s.id);
        c && (x({
            id: e.id,
            destroyOptions: {
                isBeingReplaced: !0
            }
        }), t.world.devices.devices.set(e.id, n));
        let d = E(T(e.id, e.state)),
            f = S({
                id: e.id,
                deviceClass: i,
                deviceOption: e.deviceOption,
                options: e.options,
                state: d,
                scene: r(),
                placedByClient: e.placedByClient,
                isPreview: e.isPreview,
                x: e.x,
                y: e.y,
                depth: e.depth,
                layerId: e.layerId,
                name: e.name
            });
        return f ? (r().worldManager.devices.addDevice(f), f == null || f.onInit(), e.isPreview || r().worldManager.wires.onDeviceChange(f.id), e.onPlace && e.onPlace(f), (u || l) && f && !e.placedByClient && (f.parts.showing = !0, f.parts.forceHide(), f.colliders.hideDebug(), f.shadows.hide(), f.onHide && f.onHide()), f) : null
    };
export {
    O as a, T as c, _ as d, h as f, j as i, x as l, W as n, D as o, p, L as r, E as s, G as t, y as u
};