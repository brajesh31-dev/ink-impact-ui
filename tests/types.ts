import type { PressureType, PressureInputDetail } from '@brajesh31-dev/ink-impact-ui/pressure-type';
import type { SnapClack, SnapClackDetail } from '@brajesh31-dev/ink-impact-ui/snap-clack';
import type { SweepType, SweepSelection } from '@brajesh31-dev/ink-impact-ui/sweep-type';
import type { BeatStack } from '@brajesh31-dev/ink-impact-ui/beat-stack';
import type { StampConfirm } from '@brajesh31-dev/ink-impact-ui/stamp-confirm';
import type { ImprintPick, ImprintId } from '@brajesh31-dev/ink-impact-ui/imprint-pick';
import type { PanelOrder, PanelId } from '@brajesh31-dev/ink-impact-ui/panel-order';
import type { InkTypewriter } from '@brajesh31-dev/ink-impact-ui/ink-typewriter';
import type { InkWindow, InkInterval } from '@brajesh31-dev/ink-impact-ui/ink-window';
import type { InkFold } from '@brajesh31-dev/ink-impact-ui/ink-fold';
import type { InkPagination, InkPaginationDetail } from '@brajesh31-dev/ink-impact-ui/ink-pagination';
import type { InkRating } from '@brajesh31-dev/ink-impact-ui/ink-rating';
import type { InkSplitter } from '@brajesh31-dev/ink-impact-ui/ink-splitter';
import type { InkVectorPad, InkVector } from '@brajesh31-dev/ink-impact-ui/ink-vector-pad';

const pressure: PressureType = document.createElement('ii-pressure-type');
pressure.value = 42;
const rangeValue: number = pressure.value;
const pressureEvent: PressureInputDetail = {value: rangeValue};

const relay: SnapClack = document.createElement('ii-snap-clack');
relay.checked = true;
const state: 'on'|'off' = relay.value;
const relayEvent: SnapClackDetail = {checked: relay.checked};

const sweep: SweepType = document.createElement('ii-sweep-type');
sweep.value = 'left';
const selected: SweepSelection = sweep.value;

const beats: BeatStack = document.createElement('ii-beat-stack');
beats.value = '4';
const beatNumber: number = beats.value;

const stamp: StampConfirm = document.createElement('ii-stamp-confirm');
stamp.confirmed = true;
const holdDuration: number = stamp.duration;

const impressions: ImprintPick = document.createElement('ii-imprint-pick');
impressions.value = ['tick','tock'];
const impressionIds: ImprintId[] = impressions.value;

const order: PanelOrder = document.createElement('ii-panel-order');
order.value = ['pow','bap','zing'];
const orderIds: PanelId[] = order.value;

const writer: InkTypewriter = document.createElement('ii-ink-typewriter');
writer.value = 'proof';
writer.required = true;
const valid: boolean = writer.checkValidity();
const validity: ValidityState = writer.validity;

const windowControl: InkWindow = document.createElement('ii-ink-window');
windowControl.value = [12,88];
const interval: InkInterval = windowControl.value;

const fold: InkFold = document.createElement('ii-ink-fold');
fold.open = true;
const disclosure: 'open'|'closed' = fold.value;

const page: InkPagination = document.createElement('ii-ink-pagination');
page.value = 7;
const event: InkPaginationDetail = {page: page.value,pages:page.pages};

const rating: InkRating = document.createElement('ii-ink-rating');
rating.value = 4.5;
const score: number = rating.value;

const splitter: InkSplitter = document.createElement('ii-ink-splitter');
splitter.value = 60;
const vector: InkVectorPad = document.createElement('ii-ink-vector-pad');
vector.value = [12,88];
const vectorValue: InkVector = vector.value;
void [splitter,vectorValue];

// Negative compile assertions: invalid assignments must not become accepted API.
// @ts-expect-error pressure is not an object
pressure.value = {};
// @ts-expect-error sweep only accepts known lanes
sweep.value = 'north';
// @ts-expect-error value is derived from its Boolean disclosure
fold.value = 'open';
// @ts-expect-error page count is an attribute configuration, not a setter
page.pages = 15;
void [pressureEvent,state,relayEvent,selected,beatNumber,holdDuration,impressionIds,orderIds,valid,validity,interval,disclosure,event,score];
