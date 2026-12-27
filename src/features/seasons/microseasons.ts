/**
 * The 72 small seasons (七十二候) of the traditional Japanese calendar.
 * Start dates are approximate and can move by a day from year to year.
 */
const list = `0101|雪下出麦|Wheat sprouts beneath the snow
0105|芹乃栄|Water parsley thrives
0110|水泉動|Springs stir under the ice
0115|雉始雊|Pheasants begin to call
0120|款冬華|Butterbur buds appear
0125|水沢腹堅|Ice thickens on the streams
0130|鶏始乳|Hens begin to lay
0204|東風解凍|The east wind melts the ice
0209|黄鶯睍睆|Bush warblers sing in the hills
0214|魚上氷|Fish rise through broken ice
0219|土脉潤起|Rain softens the soil
0224|霞始靆|The first haze drifts in
0301|草木萌動|Grass sprouts, trees bud
0306|蟄虫啓戸|Sleeping insects open their doors
0311|桃始笑|The first peach blossoms smile
0316|菜虫化蝶|Caterpillars become butterflies
0321|雀始巣|Sparrows start to nest
0326|櫻始開|The first cherry blossoms open
0331|雷乃発声|Thunder is heard far away
0405|玄鳥至|The swallows come back
0410|鴻雁北|Wild geese fly north
0415|虹始見|The first rainbows appear
0420|葭始生|Reeds begin to sprout
0425|霜止出苗|The last frost, the first rice shoots
0430|牡丹華|Peonies bloom
0505|蛙始鳴|Frogs start singing
0510|蚯蚓出|Earthworms come up
0515|竹笋生|Bamboo shoots appear
0521|蚕起食桑|Silkworms wake and feast
0526|紅花栄|Safflowers are in full colour
0531|麦秋至|Wheat is ready to harvest
0606|蟷螂生|Praying mantises hatch
0611|腐草為螢|Fireflies rise from damp grass
0616|梅子黄|Plums turn yellow
0621|乃東枯|Self-heal withers
0627|菖蒲華|Irises bloom
0702|半夏生|Crow-dipper sprouts
0707|温風至|Warm winds arrive
0712|蓮始開|The first lotus opens
0717|鷹乃学習|Young hawks learn to fly
0723|桐始結花|Paulownia trees set seed
0729|土潤溽暑|The earth is damp, the air is heavy
0803|大雨時行|Great rains come and go
0808|涼風至|The first cool wind
0813|寒蝉鳴|Evening cicadas sing
0818|蒙霧升降|Thick fog settles in
0823|綿柎開|Cotton flowers open
0828|天地始粛|The heat begins to rest
0902|禾乃登|Rice ripens
0908|草露白|White dew on the grass
0913|鶺鴒鳴|Wagtails sing
0918|玄鳥去|The swallows leave
0923|雷乃収声|Thunder goes quiet
0928|蟄虫坏戸|Insects close their doors
1003|水始涸|The rice fields are drained
1008|鴻雁来|Wild geese return
1013|菊花開|Chrysanthemums open
1018|蟋蟀在戸|Crickets sing at the door
1023|霜始降|The first frost
1028|霎時施|Light rain passes through
1102|楓蔦黄|Maple and ivy turn
1107|山茶始開|Camellias begin to bloom
1112|地始凍|The ground starts to freeze
1117|金盞香|Daffodils scent the air
1122|虹蔵不見|Rainbows hide away
1127|朔風払葉|The north wind sweeps the leaves
1202|橘始黄|Citrus leaves turn yellow
1207|閉塞成冬|The sky closes, winter begins
1212|熊蟄穴|Bears settle into their dens
1217|鱖魚群|Salmon gather upstream
1222|乃東生|Self-heal sprouts
1227|麋角解|Deer shed their antlers`.split('\n').map(row => { const [start, kanji, name] = row.split('|'); return { start, kanji, name }; });

/** Today's small season, using the date in Japan. */
export function currentMicroseason(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? '01';
  const today = part('month') + part('day');
  const index = list.reduce((found, item, i) => item.start <= today ? i : found, 0);
  return { ...list[index], number: (index + 65) % 72 + 1 };
}
