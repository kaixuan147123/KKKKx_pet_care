export function MapIllustration() {
  return (
    <svg className="pet-map" viewBox="0 0 680 430" role="img" aria-labelledby="mapTitle mapDesc" preserveAspectRatio="xMidYMid slice">
      <title id="mapTitle">泡泡窝宠物洗护陕西北路店位置示意图</title>
      <desc id="mapDesc">清爽可爱的宠物店风格地图，门店标记在上海市普陀区宜川路街道陕西北路1620号。</desc>
      <rect width="680" height="430" fill="transparent" />
      <path className="map-land" d="M24 36h182c22 0 38 18 34 40l-18 96c-3 17-18 29-35 29H38c-18 0-32-14-32-32V54c0-10 8-18 18-18Z" />
      <path className="map-land" d="M414 18h220c20 0 36 16 36 36v86c0 18-14 33-32 35l-190 18c-21 2-39-14-40-35l-7-102c-1-21 12-38 13-38Z" />
      <path className="map-hospital" d="M485 78h150c15 0 27 12 27 27v78c0 16-13 29-29 29H492c-16 0-29-13-29-29v-82c0-13 9-23 22-23Z" />
      <path className="map-park" d="M182 258c46-41 123-55 190-42 68 14 101 55 119 112 8 26-11 52-38 53l-276 7c-25 1-45-19-45-44v-22c0-24 19-48 50-64Z" />
      <path className="map-land" d="M42 255h126c20 0 36 16 36 36v82c0 18-14 32-32 32H42c-18 0-32-14-32-32v-86c0-18 14-32 32-32Z" />
      <path className="map-road-base" d="M190 -30 C238 72 302 142 364 206 C426 272 486 342 532 460" />
      <path className="map-road map-road-main" d="M190 -30 C238 72 302 142 364 206 C426 272 486 342 532 460" />
      <path className="map-road-line" d="M190 -30 C238 72 302 142 364 206 C426 272 486 342 532 460" />
      <path className="map-road-base" d="M-30 210 C116 196 218 184 324 160 C430 136 558 112 710 86" />
      <path className="map-road" d="M-30 210 C116 196 218 184 324 160 C430 136 558 112 710 86" />
      <path className="map-road-line" d="M-30 210 C116 196 218 184 324 160 C430 136 558 112 710 86" />
      <path className="map-road-base" d="M-30 340 C108 318 220 309 328 286 C438 262 548 240 710 232" />
      <path className="map-road" d="M-30 340 C108 318 220 309 328 286 C438 262 548 240 710 232" />
      <path className="map-road-line" d="M-30 340 C108 318 220 309 328 286 C438 262 548 240 710 232" />
      <path className="map-small-road" d="M104 72 C158 116 196 151 236 198" />
      <path className="map-small-road" d="M430 34 C410 88 395 123 356 170" />
      <path className="map-small-road" d="M540 210 C510 248 488 280 462 322" />
      <path className="map-small-road" d="M235 346 C282 330 342 330 392 350" />
      <path className="map-path" d="M180 285 C233 267 269 253 312 221 C331 207 344 200 360 194" />
      <text className="map-text" x="318" y="112" transform="rotate(46 318 112)">陕西北路</text>
      <text className="map-text-small" x="62" y="183" transform="rotate(-8 62 183)">澳门路</text>
      <text className="map-text-small" x="472" y="230" transform="rotate(-4 472 230)">宜川路街道</text>
      <text className="map-text-small" x="498" y="126">普陀区人民医院</text>
      <text className="map-text-small" x="214" y="333">宜川公园</text>
      <text className="map-text-small" x="334" y="178">华生大厦</text>
      <circle className="map-pin-shadow" cx="374" cy="226" r="18" />
      <path className="map-pin" d="M374 172c-27 0-49 21-49 47 0 36 49 84 49 84s49-48 49-84c0-26-22-47-49-47Z" />
      <circle className="map-pin-core" cx="374" cy="219" r="20" />
      <path className="map-paw" d="M374 231c-7 0-12-4-12-10 0-5 5-9 12-9s12 4 12 9c0 6-5 10-12 10Z" />
      <circle className="map-paw" cx="357" cy="208" r="6" />
      <circle className="map-paw" cx="369" cy="201" r="6" />
      <circle className="map-paw" cx="382" cy="202" r="6" />
      <circle className="map-paw" cx="393" cy="211" r="5" />
      <rect className="map-shop-tag" x="392" y="165" width="150" height="54" rx="8" />
      <text className="map-text" x="410" y="188">我们的店</text>
      <text className="map-text-small" x="410" y="207">陕西北路 1620 号</text>
    </svg>
  );
}
