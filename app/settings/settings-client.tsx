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
import { saveUserSettings } from "@/app/actions/settings"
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

interface SettingsClientProps {
  initialSettings: UserSettings
  accountName: string
}

export function SettingsClient({ initialSettings, accountName }: SettingsClientProps) {
  const router = useRouter()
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
      const result = await saveUserSettings(settings)
      if (!result.ok) {
        setFeedback({ type: "error", text: result.error === "invalid" ? copy.invalid : copy.failed })
        return
      }
      setFeedback({ type: "success", text: copy.saved })
      router.refresh()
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
            {copy.account} <span className="font-medium text-foreground">{accountName}</span>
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
                <CardDescription>{copy.profileDescription}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Field>
                  <FieldLabel htmlFor="contact-email">{copy.contactEmail}</FieldLabel>
                  <Input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={settings.contactEmail}
                    onChange={(event) => setSettings((current) => ({ ...current, contactEmail: event.target.value }))}
                  />
                  <FieldDescription>{copy.emailHint}</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone-number">{copy.phone}</FieldLabel>
                  <Input
                    id="phone-number"
                    type="tel"
                    autoComplete="tel"
                    maxLength={32}
                    value={settings.phoneNumber}
                    onChange={(event) => setSettings((current) => ({ ...current, phoneNumber: event.target.value }))}
                  />
                  <FieldDescription>{copy.phoneHint}</FieldDescription>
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
                </CardTitle>
                <CardDescription>{copy.notificationsDescription}</CardDescription>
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
                    onCheckedChange={(notificationsEnabled) => setSettings((current) => ({ ...current, notificationsEnabled }))}
                    aria-label={copy.productUpdates}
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
