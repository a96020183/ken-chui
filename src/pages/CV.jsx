import React from 'react'
import { profile, awards } from '../data/profile.js'
import { LLink, useT, useTitle } from '../i18n.jsx'
import { Container, Arrow } from '../components/ui.jsx'

// 履歷：畫面與列印（存 PDF）共用同一份版面；列印時隱藏導覽列與按鈕
// 長區塊（經歷、得獎）可以跨頁，只有單筆不切開；整塊設不切開的話，第一頁會整頁空白
function Block({ id, title, children }) {
  return (
    <section id={id} className="cv-block scroll-mt-20">
      <h2 className="border-b border-ink pb-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

// 邊界由版面自己留，瀏覽器就沒有位置印日期和網址；不支援的瀏覽器用一般頁邊界
const PRINT_CSS = `
@media print {
  @page { size: A4; margin: 12mm 14mm; }
  .cv-sheet { max-width: none !important; padding: 0 !important; }
  .cv-sheet h1 { font-size: 25pt; }
  .cv-role { font-size: 11pt; margin-top: 1mm; }
  .cv-contact { font-size: 9pt; }
  .cv-contact > li { margin-top: 0.4mm; }
  .cv-about { font-size: 10pt; line-height: 1.6; margin-top: 5mm; }
  .cv-cols { display: block !important; margin-top: 6mm; }
  .cv-main > * + *, .cv-side { margin-top: 6mm !important; }
  .cv-side { display: grid; grid-template-columns: 2fr 1fr 1.3fr; gap: 5mm 8mm; }
  .cv-side > :nth-child(2) { order: -1; grid-column: 1 / -1; }
  .cv-side > * { margin-top: 0 !important; break-inside: avoid; }
  .cv-block h2 { font-size: 9.5pt; padding-bottom: 1.2mm; break-after: avoid; }
  .cv-block h2 + div { margin-top: 2.6mm; }
  .cv-jobs > li + li { margin-top: 3.6mm !important; }
  .cv-jobs h3 { font-size: 10.5pt; break-after: avoid; }
  .cv-jobs li li, .cv-jobs p { font-size: 9.5pt; line-height: 1.55; }
  .cv-jobs ul { margin-top: 1mm; }
  .cv-jobs li li + li { margin-top: 0.5mm !important; }
  .cv-awards > li { font-size: 9pt; padding-top: 1.15mm; padding-bottom: 1.15mm; break-inside: avoid; }
  .cv-side li, .cv-side dd, .cv-side div { font-size: 9pt; }
  .cv-side dl > div { display: grid; grid-template-columns: 22mm 1fr; }
  .cv-side dl > * + * { margin-top: 0.8mm !important; }
  .cv-side dd { margin-top: 0; line-height: 1.5; }
  .cv-side dt { line-height: 1.5; font-size: 9pt; }
  .cv-side li + li { margin-top: 0.6mm !important; }
  .cv-side > :first-child li + li { margin-top: 1.8mm !important; }
}
@supports (box-decoration-break: clone) {
  @media print {
    @page { size: A4; margin: 0; }
    .cv-sheet { padding: 12mm 14mm !important; box-decoration-break: clone; }
  }
}
`

export default function CV() {
  const t = useT()
  useTitle('履歷 · 徐浩華 Ken Chui', 'CV · Ken Chui')
  return (
    <main>
      <style>{PRINT_CSS}</style>
      <Container className="cv-sheet py-10 sm:py-14">
        <div className="no-print mb-10 flex items-center justify-between gap-4">
          <LLink to="/" className="inline-flex items-center gap-1.5 text-[13px] text-mute transition hover:text-ink"><Arrow className="rotate-180" /> {t('回首頁', 'Home')}</LLink>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-ink px-4 py-2 text-[13.5px] font-medium text-white transition duration-150 ease-out hover:bg-[#262B33]"
          >
            {t('列印／存成 PDF', 'Print / save as PDF')}
          </button>
        </div>

        <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[36px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[44px]">
              {t(`${profile.nameZh} ${profile.name}`, `Ken Chui ${profile.nameZh}`)}
            </h1>
            <p className="cv-role mt-2 text-[17px] text-ink2">{t('CMoney AI 產品經理 · TapAble 共同創辦人', 'AI Product Manager, CMoney · Co-founder, TapAble')}</p>
          </div>
          <ul className="cv-contact space-y-1 text-[14px] text-ink2 sm:text-right">
            <li><a href={`mailto:${profile.email}`} className="hover:text-accent">{profile.email}</a></li>
            <li><a href={profile.linkedin} className="hover:text-accent">linkedin.com/in/kenchuihw</a></li>
            <li>{t(profile.location)} · <a href={profile.github} className="hover:text-accent">github.com/a96020183</a></li>
            <li>ken-chui.vercel.app{t('', '/en')}</li>
          </ul>
        </header>

        <p className="cv-about mt-8 max-w-3xl text-[15.5px] leading-[1.75] text-ink2">{t(profile.about)[0]}</p>

        <div className="cv-cols mt-12 grid gap-12 md:grid-cols-[1fr_17rem]">
          <div className="cv-main space-y-12">
            <Block title={t('工作經歷', 'Experience')}>
              <ol className="cv-jobs space-y-7">
                {profile.experience.map((e) => (
                  <li key={e.org + e.role.en} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-[16px] font-semibold text-ink">{t(e.role)} <span className="font-normal text-mute">· {e.org}</span></h3>
                      <span className="tnum text-[13.5px] text-mute">{t(e.period)}</span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-line2">
                      {e.points.map((pt) => <li key={pt.en} className="text-[14.5px] leading-[1.65] text-ink2">{t(pt)}{pt.href && <> <a href={pt.href} target="_blank" rel="noreferrer" className="link whitespace-nowrap">{t('看網站', 'Visit')} ↗</a></>}</li>)}
                    </ul>
                  </li>
                ))}
                {profile.earlier.items.map((e) => (
                  <li key={t(e.org)} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-[16px] font-semibold text-ink">{t(e.role)} <span className="font-normal text-mute">· {t(e.org)}</span></h3>
                      <span className="text-[13.5px] text-mute">{t('香港', 'Hong Kong')}</span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-ink2">{t(e.text)}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="awards" title={t('得獎紀錄', 'Awards')}>
              <ul className="cv-awards divide-y divide-line">
                {awards.map((a, i) => (
                  <li key={i} className="grid grid-cols-[4.5rem_1fr_auto] items-start gap-3 py-2.5 text-[14px] leading-snug">
                    <span className="tnum text-mute">{a.date}</span>
                    <span>
                      <span className="font-semibold text-ink">{t(a.result)}</span>
                      <span className={a.major ? 'font-semibold text-ink' : 'text-ink2'}> · {t(a.comp)}</span>
                      {a.work !== '—' && a.work !== 'TapAble' && <span className="text-mute"> · {t(a.work)}</span>}
                    </span>
                    <span className="text-right">
                      {a.tapable && (
                        <span className="inline-block rounded border border-line2 px-1.5 py-px text-[11px] font-medium leading-tight text-ink2">TapAble</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <aside className="cv-side space-y-10">
            <Block title={t('學歷', 'Education')}>
              <ul className="space-y-4">
                {profile.education.map((ed) => (
                  <li key={t(ed.school)}>
                    <div className="text-[14.5px] font-semibold text-ink">{t(ed.school)}</div>
                    <div className="text-[14px] text-ink2">{t(ed.dept)}</div>
                    <div className="text-[13px] text-mute">{t(ed.note)}</div>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title={t('技能', 'Skills')}>
              <dl className="space-y-3">
                {profile.skills.map((g) => (
                  <div key={t(g.label)}>
                    <dt className="text-[13px] text-mute">{t(g.label)}</dt>
                    <dd className="mt-0.5 text-[14px] leading-relaxed text-ink2">{g.items.map((it) => t(it)).join(t('、', ', '))}</dd>
                  </div>
                ))}
              </dl>
            </Block>
            <Block title={t('語言', 'Languages')}>
              <ul className="space-y-1 text-[14px] text-ink2">
                {profile.languages.map((l) => <li key={l.en}>{t(l)}</li>)}
              </ul>
            </Block>
            <Block title={t('證照', 'Certifications')}>
              <ul className="space-y-1 text-[14px] text-ink2">
                {profile.certs.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Block>
          </aside>
        </div>
      </Container>
    </main>
  )
}
