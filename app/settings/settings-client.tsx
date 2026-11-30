"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Bell,
  Check,
  Globe2,
  LogOut,
  Moon,
  Sun,
  UserRound,
} from "lucide-react"
import { useAppPreferences } from "@/components/app-preferences-provider"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import type { AppLanguage, UserSettings } from "@/lib/settings-shared"

const messages = {
  en: { settings: "Settings", subtitle: "Make Lumen feel right for you.", back: "Back to search", appearance: "Appearance", appearanceDescription: "Choose a calm white or deep black workspace.", white: "White", black: "Black", profile: "Profile", profileDescription: "Update the contact details associated with your Lumen account.", contactEmail: "Contact email", emailHint: "This is your Lumen contact email. Google sign-in stays linked to your Google account.", phone: "Phone number", phoneHint: "Optional contact number.", language: "Language", languageDescription: "Choose the language used in settings.", notifications: "Notifications", notificationsDescription: "Choose whether Lumen can send you product updates.", productUpdates: "Product updates", productUpdatesDescription: "Receive occasional updates about features and improvements.", save: "Save changes", saving: "Saving…", saved: "Your settings have been saved.", invalid: "Check your email and phone number, then try again.", failed: "Settings could not be saved. Please try again.", logout: "Log out", loggingOut: "Logging out…", account: "Signed in as", languages: "Supported languages", navLabel: "Settings sections" },
  es: { settings: "Configuración", subtitle: "Adapta Lumen a tu estilo.", back: "Volver a búsqueda", appearance: "Apariencia", appearanceDescription: "Elige un espacio de trabajo blanco o negro.", white: "Blanco", black: "Negro", profile: "Perfil", profileDescription: "Actualiza los datos de contacto de tu cuenta de Lumen.", contactEmail: "Correo de contacto", emailHint: "Este es tu correo de contacto de Lumen. El inicio de sesión de Google no cambia.", phone: "Teléfono", phoneHint: "Número de contacto opcional.", language: "Idioma", languageDescription: "Elige el idioma de la configuración.", notifications: "Notificaciones", notificationsDescription: "Elige si Lumen puede enviarte novedades.", productUpdates: "Novedades del producto", productUpdatesDescription: "Recibe novedades ocasionales sobre funciones y mejoras.", save: "Guardar cambios", saving: "Guardando…", saved: "Se guardó tu configuración.", invalid: "Revisa el correo y el teléfono e inténtalo de nuevo.", failed: "No se pudo guardar. Inténtalo de nuevo.", logout: "Cerrar sesión", loggingOut: "Cerrando sesión…", account: "Sesión iniciada como", languages: "Idiomas disponibles", navLabel: "Secciones de configuración" },
  fr: { settings: "Paramètres", subtitle: "Personnalisez Lumen selon vos préférences.", back: "Retour à la recherche", appearance: "Apparence", appearanceDescription: "Choisissez un espace blanc ou noir.", white: "Blanc", black: "Noir", profile: "Profil", profileDescription: "Modifiez les coordonnées associées à votre compte Lumen.", contactEmail: "E-mail de contact", emailHint: "Votre e-mail de contact Lumen. La connexion Google reste liée à votre compte Google.", phone: "Téléphone", phoneHint: "Numéro de contact facultatif.", language: "Langue", languageDescription: "Choisissez la langue des paramètres.", notifications: "Notifications", notificationsDescription: "Autorisez ou non Lumen à vous envoyer des actualités.", productUpdates: "Actualités du produit", productUpdatesDescription: "Recevez ponctuellement des nouvelles des fonctionnalités et améliorations.", save: "Enregistrer", saving: "Enregistrement…", saved: "Vos paramètres ont été enregistrés.", invalid: "Vérifiez votre e-mail et votre numéro, puis réessayez.", failed: "Impossible d’enregistrer. Veuillez réessayer.", logout: "Se déconnecter", loggingOut: "Déconnexion…", account: "Connecté en tant que", languages: "Langues disponibles", navLabel: "Sections des paramètres" },
  de: { settings: "Einstellungen", subtitle: "Passe Lumen an deine Wünsche an.", back: "Zurück zur Suche", appearance: "Erscheinungsbild", appearanceDescription: "Wähle einen weißen oder schwarzen Arbeitsbereich.", white: "Weiß", black: "Schwarz", profile: "Profil", profileDescription: "Aktualisiere die Kontaktdaten deines Lumen-Kontos.", contactEmail: "Kontakt-E-Mail", emailHint: "Deine Lumen-Kontaktadresse. Die Google-Anmeldung bleibt mit deinem Google-Konto verknüpft.", phone: "Telefonnummer", phoneHint: "Optionale Kontaktnummer.", language: "Sprache", languageDescription: "Wähle die Sprache der Einstellungen.", notifications: "Benachrichtigungen", notificationsDescription: "Lege fest, ob Lumen dir Produktneuigkeiten senden darf.", productUpdates: "Produktneuigkeiten", productUpdatesDescription: "Erhalte gelegentlich Neuigkeiten zu Funktionen und Verbesserungen.", save: "Änderungen speichern", saving: "Wird gespeichert…", saved: "Deine Einstellungen wurden gespeichert.", invalid: "Prüfe E-Mail und Telefonnummer und versuche es erneut.", failed: "Speichern fehlgeschlagen. Bitte versuche es erneut.", logout: "Abmelden", loggingOut: "Abmeldung…", account: "Angemeldet als", languages: "Verfügbare Sprachen", navLabel: "Einstellungsbereiche" },
  hi: { settings: "सेटिंग्स", subtitle: "Lumen को अपनी पसंद के अनुसार बनाएं।", back: "खोज पर वापस जाएं", appearance: "दिखावट", appearanceDescription: "सफेद या गहरे काले कार्यक्षेत्र में से चुनें।", white: "सफेद", black: "काला", profile: "प्रोफ़ाइल", profileDescription: "अपने Lumen खाते की संपर्क जानकारी अपडेट करें।", contactEmail: "संपर्क ईमेल", emailHint: "यह आपका Lumen संपर्क ईमेल है। Google साइन-इन आपके Google खाते से जुड़ा रहेगा।", phone: "फ़ोन नंबर", phoneHint: "वैकल्पिक संपर्क नंबर।", language: "भाषा", languageDescription: "सेटिंग्स के लिए भाषा चुनें।", notifications: "सूचनाएं", notificationsDescription: "चुनें कि Lumen आपको उत्पाद अपडेट भेज सकता है या नहीं।", productUpdates: "उत्पाद अपडेट", productUpdatesDescription: "नई सुविधाओं और सुधारों के बारे में कभी-कभी अपडेट पाएं।", save: "बदलाव सहेजें", saving: "सहेजा जा रहा है…", saved: "आपकी सेटिंग्स सहेज दी गई हैं।", invalid: "ईमेल और फ़ोन नंबर जांचकर फिर प्रयास करें।", failed: "सेटिंग्स सहेजी नहीं जा सकीं। फिर प्रयास करें।", logout: "लॉग आउट", loggingOut: "लॉग आउट हो रहा है…", account: "इस रूप में साइन इन", languages: "उपलब्ध भाषाएं", navLabel: "सेटिंग्स अनुभाग" },
  ar: { settings: "الإعدادات", subtitle: "خصص Lumen كما يناسبك.", back: "العودة إلى البحث", appearance: "المظهر", appearanceDescription: "اختر مساحة عمل بيضاء أو سوداء.", white: "أبيض", black: "أسود", profile: "الملف الشخصي", profileDescription: "حدّث بيانات الاتصال المرتبطة بحساب Lumen.", contactEmail: "بريد التواصل", emailHint: "هذا بريد التواصل في Lumen. سيظل تسجيل الدخول مرتبطًا بحساب Google.", phone: "رقم الهاتف", phoneHint: "رقم تواصل اختياري.", language: "اللغة", languageDescription: "اختر لغة الإعدادات.", notifications: "الإشعارات", notificationsDescription: "اختر ما إذا كان بإمكان Lumen إرسال تحديثات المنتج إليك.", productUpdates: "تحديثات المنتج", productUpdatesDescription: "تلقَّ تحديثات متباعدة عن الميزات والتحسينات.", save: "حفظ التغييرات", saving: "جارٍ الحفظ…", saved: "تم حفظ إعداداتك.", invalid: "تحقق من البريد ورقم الهاتف ثم حاول مجددًا.", failed: "تعذر حفظ الإعدادات. حاول مرة أخرى.", logout: "تسجيل الخروج", loggingOut: "جارٍ تسجيل الخروج…", account: "تم تسجيل الدخول باسم", languages: "اللغات المدعومة", navLabel: "أقسام الإعدادات" },
  ja: { settings: "設定", subtitle: "Lumenを自分好みに整えましょう。", back: "検索に戻る", appearance: "外観", appearanceDescription: "白または黒のワークスペースを選択します。", white: "ホワイト", black: "ブラック", profile: "プロフィール", profileDescription: "Lumenアカウントの連絡先を更新します。", contactEmail: "連絡先メール", emailHint: "Lumenで使用する連絡先です。GoogleログインはGoogleアカウントに紐づいたままです。", phone: "電話番号", phoneHint: "任意の連絡先番号です。", language: "言語", languageDescription: "設定画面の言語を選択します。", notifications: "通知", notificationsDescription: "Lumenから製品情報を受け取るか選択します。", productUpdates: "製品アップデート", productUpdatesDescription: "機能や改善に関する最新情報を時々お届けします。", save: "変更を保存", saving: "保存中…", saved: "設定を保存しました。", invalid: "メールアドレスと電話番号を確認してください。", failed: "保存できませんでした。もう一度お試しください。", logout: "ログアウト", loggingOut: "ログアウト中…", account: "ログイン中", languages: "対応言語", navLabel: "設定セクション" },
  zh: { settings: "设置", subtitle: "按你的喜好自定义 Lumen。", back: "返回搜索", appearance: "外观", appearanceDescription: "选择白色或黑色工作区。", white: "白色", black: "黑色", profile: "个人资料", profileDescription: "更新与 Lumen 账户关联的联系方式。", contactEmail: "联系邮箱", emailHint: "这是你的 Lumen 联系邮箱。Google 登录仍关联你的 Google 账户。", phone: "电话号码", phoneHint: "可选的联系电话。", language: "语言", languageDescription: "选择设置界面语言。", notifications: "通知", notificationsDescription: "选择是否接收 Lumen 产品动态。", productUpdates: "产品动态", productUpdatesDescription: "偶尔接收有关功能和改进的更新。", save: "保存更改", saving: "正在保存…", saved: "设置已保存。", invalid: "请检查邮箱和电话号码后重试。", failed: "无法保存设置，请重试。", logout: "退出登录", loggingOut: "正在退出…", account: "当前登录账户", languages: "支持的语言", navLabel: "设置分区" },
  pt: { settings: "Configurações", subtitle: "Personalize o Lumen do seu jeito.", back: "Voltar à pesquisa", appearance: "Aparência", appearanceDescription: "Escolha um espaço de trabalho branco ou preto.", white: "Branco", black: "Preto", profile: "Perfil", profileDescription: "Atualize os dados de contato da sua conta Lumen.", contactEmail: "E-mail de contato", emailHint: "Este é seu e-mail de contato no Lumen. O acesso do Google continua vinculado à sua conta Google.", phone: "Telefone", phoneHint: "Número de contato opcional.", language: "Idioma", languageDescription: "Escolha o idioma das configurações.", notifications: "Notificações", notificationsDescription: "Escolha se o Lumen pode enviar novidades do produto.", productUpdates: "Novidades do produto", productUpdatesDescription: "Receba atualizações ocasionais sobre recursos e melhorias.", save: "Salvar alterações", saving: "Salvando…", saved: "Suas configurações foram salvas.", invalid: "Confira o e-mail e o telefone e tente novamente.", failed: "Não foi possível salvar. Tente novamente.", logout: "Sair", loggingOut: "Saindo…", account: "Conectado como", languages: "Idiomas disponíveis", navLabel: "Seções de configurações" },
} satisfies Record<AppLanguage, Record<string, string>>

const languageOptions: { value: AppLanguage; label: string }[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "hi", label: "हिन्दी" },
  { value: "ar", label: "العربية" },
  { value: "ja", label: "日本語" },
  { value: "zh", label: "中文" },
  { value: "pt", label: "Português" },
]

const demoLabels: Record<AppLanguage, {
  accountDescription: string
  password: string
  passwordHint: string
  demoOnly: string
  emailUnavailable: string
  notificationsDescription: string
  guestPreview: string
}> = {
  en: { accountDescription: "Google sign-in details are shown for preview. Account credentials are managed by Google.", password: "Password", passwordHint: "Preview only. Password changes are not available here.", demoOnly: "Demo only", emailUnavailable: "Sign in with Google to show your email.", notificationsDescription: "Notification preferences are shown as a non-interactive demo.", guestPreview: "Preview mode — sign in with Google to see your account." },
  es: { accountDescription: "Los datos de inicio de sesión de Google se muestran como vista previa. Google administra las credenciales.", password: "Contraseña", passwordHint: "Solo vista previa. No puedes cambiar la contraseña aquí.", demoOnly: "Solo demo", emailUnavailable: "Inicia sesión con Google para mostrar tu correo.", notificationsDescription: "Las preferencias de notificación se muestran como una demo no interactiva.", guestPreview: "Modo de vista previa — inicia sesión con Google para ver tu cuenta." },
  fr: { accountDescription: "Les informations de connexion Google sont affichées à titre d’aperçu. Google gère les identifiants.", password: "Mot de passe", passwordHint: "Aperçu uniquement. Le mot de passe ne peut pas être modifié ici.", demoOnly: "Démo uniquement", emailUnavailable: "Connectez-vous avec Google pour afficher votre e-mail.", notificationsDescription: "Les préférences de notification sont présentées dans une démo non interactive.", guestPreview: "Mode aperçu — connectez-vous avec Google pour voir votre compte." },
  de: { accountDescription: "Google-Anmeldedaten werden nur als Vorschau angezeigt. Google verwaltet die Zugangsdaten.", password: "Passwort", passwordHint: "Nur Vorschau. Das Passwort kann hier nicht geändert werden.", demoOnly: "Nur Demo", emailUnavailable: "Melde dich mit Google an, um deine E-Mail zu sehen.", notificationsDescription: "Benachrichtigungseinstellungen werden als nicht interaktive Demo angezeigt.", guestPreview: "Vorschaumodus — melde dich mit Google an, um dein Konto zu sehen." },
  hi: { accountDescription: "Google साइन-इन विवरण केवल पूर्वावलोकन के लिए हैं। क्रेडेंशियल Google द्वारा प्रबंधित होते हैं।", password: "पासवर्ड", passwordHint: "केवल पूर्वावलोकन। यहां पासवर्ड नहीं बदला जा सकता।", demoOnly: "केवल डेमो", emailUnavailable: "अपना ईमेल देखने के लिए Google से साइन इन करें।", notificationsDescription: "सूचना प्राथमिकताएं केवल डेमो के रूप में दिखाई गई हैं और बदली नहीं जा सकतीं।", guestPreview: "पूर्वावलोकन मोड — अपना खाता देखने के लिए Google से साइन इन करें।" },
  ar: { accountDescription: "تُعرض تفاصيل تسجيل الدخول إلى Google للمعاينة فقط. تدير Google بيانات الاعتماد.", password: "كلمة المرور", passwordHint: "للمعاينة فقط. لا يمكن تغيير كلمة المرور هنا.", demoOnly: "عرض تجريبي فقط", emailUnavailable: "سجّل الدخول باستخدام Google لعرض بريدك الإلكتروني.", notificationsDescription: "تُعرض تفضيلات الإشعارات كعرض تجريبي غير تفاعلي.", guestPreview: "وضع المعاينة — سجّل الدخول باستخدام Google لعرض حسابك." },
  ja: { accountDescription: "Googleのログイン情報はプレビューとして表示されます。認証情報はGoogleが管理します。", password: "パスワード", passwordHint: "プレビューのみ。ここではパスワードを変更できません。", demoOnly: "デモのみ", emailUnavailable: "メールを表示するにはGoogleでログインしてください。", notificationsDescription: "通知設定は操作できないデモとして表示されます。", guestPreview: "プレビューモード — Googleでログインするとアカウントを確認できます。" },
  zh: { accountDescription: "Google 登录信息仅用于预览。账户凭据由 Google 管理。", password: "密码", passwordHint: "仅供预览。此处无法更改密码。", demoOnly: "仅演示", emailUnavailable: "使用 Google 登录后即可显示邮箱。", notificationsDescription: "通知偏好仅作为不可交互的演示展示。", guestPreview: "预览模式 — 使用 Google 登录以查看你的账户。" },
  pt: { accountDescription: "Os dados de login do Google são exibidos apenas como prévia. O Google gerencia as credenciais.", password: "Senha", passwordHint: "Apenas prévia. Não é possível alterar a senha aqui.", demoOnly: "Apenas demonstração", emailUnavailable: "Entre com o Google para exibir seu e-mail.", notificationsDescription: "As preferências de notificação são exibidas como uma demonstração não interativa.", guestPreview: "Modo de prévia — entre com o Google para ver sua conta." },
}

interface SettingsClientProps {
  initialSettings: UserSettings
  accountName: string
  accountEmail: string
}

export function SettingsClient({ initialSettings, accountName, accountEmail }: SettingsClientProps) {
  const router = useRouter()
  const { updatePreferences } = useAppPreferences()
  const [settings, setSettings] = useState(initialSettings)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const copy = messages[settings.language]

  useEffect(() => {
    document.documentElement.classList.toggle("dark", settings.appearance === "dark")
    document.documentElement.lang = settings.language
    document.documentElement.dir = settings.language === "ar" ? "rtl" : "ltr"
  }, [settings.appearance, settings.language])

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)
    setFeedback(null)

    try {
      const saved = await updatePreferences({
        appearance: settings.appearance,
        language: settings.language,
      })
      if (!saved) {
        setFeedback({ type: "error", text: copy.failed })
        return
      }
      setFeedback({ type: "success", text: copy.saved })
    } catch {
      setFeedback({ type: "error", text: copy.failed })
    } finally {
      setIsSaving(false)
    }
  }

  async function handleLogout() {
    setIsLoggingOut(true)
    try {
      const response = await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
      if (!response.ok) throw new Error("Could not end the session")
      window.localStorage.removeItem("lumen-account-created")
      router.replace("/")
      router.refresh()
    } catch {
      setFeedback({ type: "error", text: copy.failed })
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5">
          <Link href="/" className="font-serif text-xl font-medium tracking-[0.16em]" aria-label="Lumen home">
            LUMEN
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              {copy.back}
            </Link>
          </Button>
        </header>

        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">{copy.settings}</p>
          <h1 className="font-serif text-4xl font-light tracking-tight sm:text-5xl">{copy.settings}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{copy.subtitle}</p>
          <p className="mt-5 text-xs text-muted-foreground">
            {accountEmail ? (
              <>
                {copy.account} <span className="font-medium text-foreground">{accountName}</span>
              </>
            ) : (
              <span>{demoLabels[settings.language].guestPreview}</span>
            )}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
          <nav aria-label={copy.navLabel} className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-8 lg:h-fit lg:flex-col lg:overflow-visible">
            <a href="#appearance" className="shrink-0 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.appearance}</a>
            <a href="#profile" className="shrink-0 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.profile}</a>
            <a href="#language" className="shrink-0 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.language}</a>
            <a href="#notifications" className="shrink-0 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{copy.notifications}</a>
          </nav>

          <form onSubmit={handleSave} className="space-y-5">
            <Card id="appearance" className="scroll-mt-8 border-border/80 bg-card/70">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif text-xl font-medium">
                  <Sun className="size-4 text-primary" aria-hidden="true" /> {copy.appearance}
                </CardTitle>
                <CardDescription>{copy.appearanceDescription}</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {(["light", "dark"] as const).map((appearance) => {
                  const selected = settings.appearance === appearance
                  const isDark = appearance === "dark"
                  return (
                    <button
                      key={appearance}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSettings((current) => ({ ...current, appearance }))}
                      className={`group flex min-h-24 items-center justify-between rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected ? "border-primary bg-primary/5" : "border-border hover:border-foreground/30"}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`flex size-10 items-center justify-center rounded-full border ${isDark ? "border-white/15 bg-zinc-950 text-white" : "border-black/10 bg-white text-zinc-800"}`}>
                          {isDark ? <Moon className="size-4" aria-hidden="true" /> : <Sun className="size-4" aria-hidden="true" />}
                        </span>
                        <span>
                          <span className="block text-sm font-medium">{isDark ? copy.black : copy.white}</span>
                          <span className="mt-1 block text-xs text-muted-foreground">{isDark ? "#090909" : "#ffffff"}</span>
                        </span>
                      </span>
                      {selected ? <Check className="size-4 text-primary" aria-hidden="true" /> : null}
                    </button>
                  )
                })}
              </CardContent>
            </Card>

            <Card id="profile" className="scroll-mt-8 border-border/80 bg-card/70">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif text-xl font-medium">
                  <UserRound className="size-4 text-primary" aria-hidden="true" /> {copy.profile}
                </CardTitle>
                <CardDescription>{demoLabels[settings.language].accountDescription}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <Field>
                  <FieldLabel htmlFor="google-email">{copy.contactEmail}</FieldLabel>
                  <Input
                    id="google-email"
                    type="email"
                    autoComplete="email"
                    value={accountEmail}
                    placeholder={demoLabels[settings.language].emailUnavailable}
                    readOnly
                    className="bg-muted/40"
                  />
                  <FieldDescription>{copy.emailHint}</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="demo-password">{demoLabels[settings.language].password}</FieldLabel>
                  <Input
                    id="demo-password"
                    type="password"
                    autoComplete="off"
                    value="demo-password"
                    readOnly
                    className="bg-muted/40"
                  />
                  <FieldDescription>{demoLabels[settings.language].passwordHint}</FieldDescription>
                </Field>
              </CardContent>
            </Card>

            <Card id="language" className="scroll-mt-8 border-border/80 bg-card/70">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif text-xl font-medium">
                  <Globe2 className="size-4 text-primary" aria-hidden="true" /> {copy.language}
                </CardTitle>
                <CardDescription>{copy.languageDescription}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <label htmlFor="language-select" className="text-sm font-medium">{copy.languages}</label>
                <Select
                  value={settings.language}
                  onValueChange={(value: AppLanguage) => setSettings((current) => ({ ...current, language: value }))}
                >
                  <SelectTrigger id="language-select" className="w-full max-w-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languageOptions.map((language) => (
                      <SelectItem key={language.value} value={language.value}>{language.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card id="notifications" className="scroll-mt-8 border-border/80 bg-card/70">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif text-xl font-medium">
                  <Bell className="size-4 text-primary" aria-hidden="true" /> {copy.notifications}
                  <span className="rounded-full border border-border px-2 py-0.5 font-sans text-[10px] font-medium text-muted-foreground">
                    {demoLabels[settings.language].demoOnly}
                  </span>
                </CardTitle>
                <CardDescription>{demoLabels[settings.language].notificationsDescription}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between gap-5">
                  <div className="space-y-1">
                    <label htmlFor="product-updates" className="text-sm font-medium">{copy.productUpdates}</label>
                    <p className="text-sm text-muted-foreground">{copy.productUpdatesDescription}</p>
                  </div>
                  <Switch
                    id="product-updates"
                    checked={settings.notificationsEnabled}
                    disabled
                    aria-label={`${copy.productUpdates} — ${demoLabels[settings.language].demoOnly}`}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div aria-live="polite" className="min-h-5 text-sm">
                {feedback ? (
                  <p className={feedback.type === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"} role={feedback.type === "error" ? "alert" : "status"}>
                    {feedback.text}
                  </p>
                ) : null}
              </div>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? copy.saving : copy.save}
              </Button>
            </div>

            <Card className="border-destructive/30 bg-destructive/[0.025]">
              <CardContent className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div>
                  <p className="text-sm font-medium">{copy.logout}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{accountName}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <LogOut data-icon="inline-start" aria-hidden="true" />
                  {isLoggingOut ? copy.loggingOut : copy.logout}
                </Button>
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </main>
  )
}
