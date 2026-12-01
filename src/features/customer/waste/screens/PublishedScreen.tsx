
export function Published({ params }: any) {
  const { t, replace, tab, listings } = useApp()
  const l = listings.find((x) => x.id === params.id)!
  const go = replace
  return <Screen title={null} noBack footer={<><Btn onClick={() => go('w.listing', { id: l.id })}>{t('View listing')}</Btn><Btn variant="secondary" onClick={() => tab('w.home')}>{t('Back to dashboard')}</Btn></>}><Confirmed title={t('Listing published')} body={t('Recyclers nearby can now see and request it.')} ref_={'LST-' + l.id.toUpperCase()}><List><div><ListingRow l={l} onClick={() => go('w.listing', { id: l.id })} /></div></List></Confirmed></Screen>
}
