import { useCallback, useEffect } from "react";
import { LANGUAGE_KEY, useLocal } from "@/lib/store";

export const LANGUAGES = [
  { value: "en", label: "English", locale: "en-GB" },
  { value: "ja", label: "日本語", locale: "ja" },
  { value: "zh", label: "简体中文", locale: "zh-CN" },
  { value: "ko", label: "한국어", locale: "ko" },
  { value: "es", label: "Español", locale: "es" },
] as const;

export type Language = (typeof LANGUAGES)[number]["value"];
type MessageVars = Record<string, string | number>;
type Translation = Record<Exclude<Language, "en">, string>;

const messages = {
  Home: { ja: "ホーム", zh: "首页", ko: "홈", es: "Inicio" },
  Discover: { ja: "見つける", zh: "发现", ko: "탐색", es: "Descubrir" },
  Chat: { ja: "チャット", zh: "聊天", ko: "채팅", es: "Chat" },
  Events: { ja: "イベント", zh: "活动", ko: "이벤트", es: "Eventos" },
  Main: { ja: "メイン", zh: "主导航", ko: "주 메뉴", es: "Principal" },
  Back: { ja: "戻る", zh: "返回", ko: "뒤로", es: "Volver" },
  Settings: { ja: "設定", zh: "设置", ko: "설정", es: "Ajustes" },
  Language: { ja: "言語", zh: "语言", ko: "언어", es: "Idioma" },
  "App controls change language. Names, places and creative writing stay as written.": {
    ja: "アプリの操作表示が切り替わります。名前、場所、クリエイターの文章は原文のままです。",
    zh: "应用控件会切换语言。姓名、地点和创作者文字保留原文。",
    ko: "앱 메뉴와 버튼의 언어가 바뀝니다. 이름, 장소와 크리에이터의 글은 원문 그대로 표시됩니다.",
    es: "Los controles cambian de idioma. Los nombres, lugares y textos creativos se mantienen como están escritos.",
  },
  Privacy: { ja: "プライバシー", zh: "隐私", ko: "개인정보", es: "Privacidad" },
  "Your pin shows your neighbourhood only. We never track live location.": {
    ja: "ピンに表示されるのはエリアだけです。現在地を追跡することはありません。",
    zh: "你的定位点只显示所在街区，我们绝不追踪实时位置。",
    ko: "내 핀에는 동네만 표시됩니다. 실시간 위치는 추적하지 않습니다.",
    es: "Tu marcador solo muestra tu barrio. Nunca seguimos tu ubicación en tiempo real.",
  },
  Accessibility: { ja: "アクセシビリティ", zh: "辅助功能", ko: "접근성", es: "Accesibilidad" },
  "Text size": { ja: "文字サイズ", zh: "文字大小", ko: "텍스트 크기", es: "Tamaño del texto" },
  Default: { ja: "標準", zh: "默认", ko: "기본값", es: "Predeterminado" },
  Large: { ja: "大きく", zh: "大", ko: "크게", es: "Grande" },
  "Extra large": { ja: "とても大きく", zh: "特大", ko: "아주 크게", es: "Muy grande" },
  "Reduce motion": { ja: "動きを減らす", zh: "减少动态效果", ko: "움직임 줄이기", es: "Reducir movimiento" },
  "A calmer spin. Your device’s motion preference stays on too.": {
    ja: "動きを穏やかにします。デバイスの設定も引き続き適用されます。",
    zh: "让转动更平静，同时保留设备的动态效果设置。",
    ko: "움직임을 차분하게 줄입니다. 기기의 동작 줄이기 설정도 계속 적용됩니다.",
    es: "Un movimiento más suave. La preferencia de movimiento de tu dispositivo también se mantiene.",
  },
  "Edit profile": { ja: "プロフィールを編集", zh: "编辑个人资料", ko: "프로필 편집", es: "Editar perfil" },
  "Get verified": { ja: "認証を受ける", zh: "获取认证", ko: "인증받기", es: "Verifícate" },
  Notifications: { ja: "通知", zh: "通知", ko: "알림", es: "Notificaciones" },
  "Terms & Conditions": { ja: "利用規約", zh: "条款与条件", ko: "이용약관", es: "Términos y condiciones" },
  Help: { ja: "ヘルプ", zh: "帮助", ko: "도움말", es: "Ayuda" },
  "Not active in this prototype just yet": {
    ja: "この機能はプロトタイプではまだ使えません", zh: "此功能在原型中暂未开放", ko: "프로토타입에서는 아직 사용할 수 없습니다", es: "Aún no está activo en este prototipo",
  },
  "Start fresh": { ja: "はじめから", zh: "重新开始", ko: "다시 시작", es: "Empezar de nuevo" },
  "Your language preference couldn’t be saved. Your device storage may be full.": {
    ja: "言語設定を保存できませんでした。デバイスの空き容量をご確認ください。",
    zh: "无法保存语言偏好，设备存储空间可能已满。",
    ko: "언어 설정을 저장하지 못했습니다. 기기 저장 공간이 부족할 수 있습니다.",
    es: "No se pudo guardar tu idioma. Puede que el almacenamiento del dispositivo esté lleno.",
  },
  "Your profile": { ja: "プロフィール", zh: "个人资料", ko: "내 프로필", es: "Tu perfil" },
  "Saved profiles": { ja: "保存したプロフィール", zh: "已收藏的个人资料", ko: "저장한 프로필", es: "Perfiles guardados" },
  Saved: { ja: "保存済み", zh: "已收藏", ko: "저장됨", es: "Guardados" },
  "Saved events": { ja: "保存したイベント", zh: "已收藏的活动", ko: "저장한 이벤트", es: "Eventos guardados" },
  "Search creatives, places": { ja: "クリエイターや場所を検索", zh: "搜索创作者或地点", ko: "크리에이터·장소 검색", es: "Busca creativos y lugares" },
  "Find your people, places…": { ja: "仲間や場所を探す…", zh: "寻找伙伴和地点…", ko: "나의 사람들과 장소 찾기…", es: "Encuentra tu gente y lugares…" },
  Creatives: { ja: "クリエイター", zh: "创作者", ko: "크리에이터", es: "Creativos" },
  Disciplines: { ja: "ジャンル", zh: "专业领域", ko: "분야", es: "Disciplinas" },
  Neighbourhoods: { ja: "エリア", zh: "街区", ko: "동네", es: "Barrios" },
  "See all": { ja: "すべて見る", zh: "查看全部", ko: "모두 보기", es: "Ver todo" },
  "Give it a spin · tap a pin · double-tap to recentre": {
    ja: "回してみて · ピンをタップ · ダブルタップで中央に",
    zh: "转动看看 · 点按定位点 · 双击回到中心",
    ko: "돌려 보세요 · 핀을 누르세요 · 두 번 눌러 가운데로",
    es: "Gira el globo · toca un marcador · toca dos veces para centrar",


  },
  pinned: { ja: "件選択中", zh: "个已选", ko: "개 선택됨", es: "seleccionados" },
  Clear: { ja: "クリア", zh: "清除", ko: "지우기", es: "Borrar" },
  Category: { ja: "カテゴリー", zh: "分类", ko: "카테고리", es: "Categoría" },
  "This is what we’re starting with — more later.": {
    ja: "まずはここから。これから増えていきます。", zh: "先从这里开始，之后会有更多。", ko: "우선 여기서 시작합니다. 더 늘어날 예정이에요.", es: "Empezamos con esto; habrá más adelante.",
  },
  "Sort creatives": { ja: "クリエイターの並び順", zh: "创作者排序", ko: "크리에이터 정렬", es: "Ordenar creativos" },
  "For you": { ja: "おすすめ", zh: "为你推荐", ko: "추천", es: "Para ti" },
  Nearest: { ja: "近い順", zh: "最近", ko: "가까운 순", es: "Más cerca" },
  Profiles: { ja: "プロフィール", zh: "个人资料", ko: "프로필", es: "Perfiles" },
  "View on globe": { ja: "地球で見る", zh: "在地球上查看", ko: "지구에서 보기", es: "Ver en el globo" },
  "Events section": { ja: "イベントセクション", zh: "活动版块", ko: "이벤트 섹션", es: "Sección de eventos" },
  "All events": { ja: "すべてのイベント", zh: "全部活动", ko: "모든 이벤트", es: "Todos los eventos" },
  Available: { ja: "参加可能", zh: "可参加", ko: "참여 가능", es: "Disponibles" },
  Booked: { ja: "予約済み", zh: "已预订", ko: "예약됨", es: "Reservados" },
  "Select day": { ja: "日付を選択", zh: "选择日期", ko: "날짜 선택", es: "Elegir día" },
  "No events on {date}.": { ja: "{date}のイベントはありません。", zh: "{date}没有活动。", ko: "{date}에는 이벤트가 없습니다.", es: "No hay eventos el {date}." },
  "Pick another day above to see what’s on.": {
    ja: "上の別の日を選んで、イベントをチェックしてみて。", zh: "选择上方的其他日期，看看有什么活动。", ko: "위에서 다른 날짜를 선택해 이벤트를 확인해 보세요.", es: "Elige otro día para ver qué hay.",
        },
  "No booked events yet.": { ja: "予約したイベントはまだありません。", zh: "还没有已预订的活动。", ko: "아직 예약한 이벤트가 없습니다.", es: "Aún no tienes eventos reservados." },
  "Join an event from Available and it will show here.": {
    ja: "参加可能なイベントに参加すると、ここに表示されます。", zh: "参加“可参加”中的活动后，会显示在这里。", ko: "참여 가능한 이벤트에 참여하면 여기에 표시됩니다.", es: "Únete a un evento disponible y aparecerá aquí.",
  },
  "Add to calendar": { ja: "カレンダーに追加", zh: "添加到日历", ko: "캘린더에 추가", es: "Añadir al calendario" },
  Cancel: { ja: "キャンセル", zh: "取消", ko: "취소", es: "Cancelar" },
  "Calendar file downloaded": { ja: "カレンダーファイルをダウンロードしました", zh: "日历文件已下载", ko: "캘린더 파일을 다운로드했습니다", es: "Archivo de calendario descargado" },
  "Booking cancelled": { ja: "予約をキャンセルしました", zh: "预订已取消", ko: "예약을 취소했습니다", es: "Reserva cancelada" },
  "{spots} spots left · {going} going": {
    ja: "残り{spots}枠 · {going}人参加", zh: "剩余{spots}个名额 · {going}人参加", ko: "{spots}자리 남음 · {going}명 참여", es: "Quedan {spots} plazas · {going} asisten",
  },
  "Save {title}": { ja: "{title}を保存", zh: "收藏{title}", ko: "{title} 저장", es: "Guardar {title}" },
  "Unsave {title}": { ja: "{title}の保存を解除", zh: "取消收藏{title}", ko: "{title} 저장 취소", es: "Quitar {title} de guardados" },
  "New competition": { ja: "新しいコンペ", zh: "新竞赛", ko: "새 콘테스트", es: "Nuevo concurso" },
  "The professional idea competition": {
    ja: "プロのアイデアコンペ", zh: "专业创意竞赛", ko: "프로페셔널 아이디어 콘테스트", es: "El concurso de ideas profesionales",
  },
  "Join the competition": { ja: "コンペに参加", zh: "参加竞赛", ko: "콘테스트 참가하기", es: "Unirse al concurso" },
  "Vote for teams": { ja: "チームに投票", zh: "为团队投票", ko: "팀에 투표하기", es: "Votar por equipos" },
  "Close competition announcement": {
    ja: "コンペのお知らせを閉じる", zh: "关闭竞赛公告", ko: "콘테스트 안내 닫기", es: "Cerrar el anuncio del concurso",
  },
  Brief: { ja: "お題", zh: "主题", ko: "브리프", es: "Brief" },
  "Set by NAMED": { ja: "NAMEDが設定", zh: "由NAMED制定", ko: "NAMED가 설정", es: "Definido por NAMED" },
  Dates: { ja: "日程", zh: "日期", ko: "날짜", es: "Fechas" },
  Teams: { ja: "チーム", zh: "团队", ko: "팀", es: "Equipos" },
  "Solo or up to 4": { ja: "ソロまたは最大4人", zh: "单人或最多4人", ko: "혼자 또는 최대 4명", es: "En solitario o hasta 4" },
  Prize: { ja: "賞金・賞品", zh: "奖品", ko: "상금·상품", es: "Premio" },
  "This round’s brief": { ja: "今回のお題", zh: "本轮主题", ko: "이번 라운드 브리프", es: "Brief de esta ronda" },
  "Your status": { ja: "現在の状況", zh: "你的状态", ko: "내 상태", es: "Tu estado" },
  "Vote · {left} of {max} left today": {
    ja: "投票 · 今日はあと{max}票中{left}票", zh: "投票 · 今日{max}票还剩{left}票", ko: "투표 · 오늘 {max}표 중 {left}표 남음", es: "Votar · quedan {left} de {max} votos hoy",
  },
  "Entry sent": { ja: "エントリー送信済み", zh: "作品已提交", ko: "출품 완료", es: "Propuesta enviada" },
  "Team: {name}": { ja: "チーム：{name}", zh: "团队：{name}", ko: "팀: {name}", es: "Equipo: {name}" },
  "Going solo": { ja: "ソロで参加", zh: "单人参加", ko: "혼자 참여", es: "En solitario" },
  "Applied to {count} teams": { ja: "応募したチーム：{count}", zh: "已申请{count}个团队", ko: "{count}개 팀에 지원함", es: "Solicitud enviada a {count} equipos" },
  "Not entered yet": { ja: "まだ未参加", zh: "尚未参加", ko: "아직 참여하지 않음", es: "Aún no participas" },
  "Saved filter": { ja: "保存リストのフィルター", zh: "收藏筛选", ko: "저장 항목 필터", es: "Filtro de guardados" },
  Works: { ja: "作品", zh: "作品", ko: "작품", es: "Obras" },
  "Nothing saved yet.": { ja: "まだ保存していません。", zh: "还没有收藏。", ko: "아직 저장한 항목이 없습니다.", es: "Aún no hay nada guardado." },
  "Find someone": { ja: "誰かを探す", zh: "寻找创作者", ko: "사람 찾기", es: "Buscar a alguien" },
  "No saved works yet.": { ja: "保存した作品はまだありません。", zh: "还没有收藏的作品。", ko: "아직 저장한 작품이 없습니다.", es: "Aún no hay obras guardadas." },
  "No saved events yet.": { ja: "保存したイベントはまだありません。", zh: "还没有收藏的活动。", ko: "아직 저장한 이벤트가 없습니다.", es: "Aún no hay eventos guardados." },
  "Browse events": { ja: "イベントを見る", zh: "浏览活动", ko: "이벤트 둘러보기", es: "Explorar eventos" },
  "Unsave {name}": { ja: "{name}の保存を解除", zh: "取消收藏{name}", ko: "{name} 저장 취소", es: "Quitar {name} de guardados" },
  "No chats yet.": { ja: "チャットはまだありません。", zh: "还没有聊天。", ko: "아직 채팅이 없습니다.", es: "Aún no hay chats." },
  "Find someone you vibe with and tap DM me.": {
    ja: "気の合う人を見つけて「DMする」をタップしてみて。", zh: "找到合拍的人，点按“私信我”。", ko: "마음이 맞는 사람을 찾아 DM을 보내 보세요.", es: "Encuentra a alguien afín y toca Enviar DM.",
  },
  Blocked: { ja: "ブロック済み", zh: "已屏蔽", ko: "차단됨", es: "Bloqueado" },
  "You: ": { ja: "自分：", zh: "你：", ko: "나: ", es: "Tú: " },
  All: { ja: "すべて", zh: "全部", ko: "전체", es: "Todo" },
  Tattoo: { ja: "タトゥー", zh: "纹身", ko: "타투", es: "Tatuaje" },
  Hair: { ja: "ヘア", zh: "美发", ko: "헤어", es: "Peluquería" },
  Piercing: { ja: "ピアス", zh: "穿孔", ko: "피어싱", es: "Piercing" },
  Nails: { ja: "ネイル", zh: "美甲", ko: "네일", es: "Uñas" },
  "Art & Illustration": { ja: "アート・イラスト", zh: "艺术与插画", ko: "아트·일러스트", es: "Arte e ilustración" },
  Photography: { ja: "写真", zh: "摄影", ko: "포토그래피", es: "Fotografía" },
  "Music/DJ": { ja: "音楽・DJ", zh: "音乐/DJ", ko: "음악/DJ", es: "Música/DJ" },
  Stylist: { ja: "スタイリスト", zh: "造型师", ko: "스타일리스트", es: "Estilismo" },
  Fashion: { ja: "ファッション", zh: "时尚", ko: "패션", es: "Moda" },
  Modelling: { ja: "モデル", zh: "模特", ko: "모델링", es: "Modelaje" },
  "No matches this time.": { ja: "今回は見つかりませんでした。", zh: "这次没有找到匹配结果。", ko: "이번에는 일치하는 결과가 없습니다.", es: "No hay coincidencias esta vez." },
  "Try another word or tap “All” — the collective is growing.": {
    ja: "別の言葉を試すか「すべて」をタップしてみて。コレクティブは広がっています。", zh: "试试其他关键词，或点按“全部”。社群正在不断壮大。", ko: "다른 검색어를 입력하거나 ‘전체’를 눌러 보세요. 컬렉티브가 계속 커지고 있어요.", es: "Prueba otra palabra o toca “Todo”: la comunidad sigue creciendo.",
  },
} satisfies Record<string, Translation>;

export type MessageKey = keyof typeof messages;

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language.value === value);
}

export function translate(language: Language, key: MessageKey, vars: MessageVars = {}) {
  let message: string = language === "en" ? key : messages[key][language];
  for (const [name, value] of Object.entries(vars)) message = message.replaceAll(`{${name}}`, String(value));
  return message;
}

export function useI18n() {
  const [stored, setStored] = useLocal<Language>(LANGUAGE_KEY, "en");
  const language: Language = isLanguage(stored) ? stored : "en";
  const locale = LANGUAGES.find((item) => item.value === language)?.locale ?? "en-GB";
  const t = useCallback((key: MessageKey, vars?: MessageVars) => translate(language, key, vars), [language]);
  return { language, locale, setLanguage: setStored, t };
}

export function useDocumentLanguage() {
  const { locale } = useI18n();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
}
