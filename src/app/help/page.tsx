import { BottomNav } from "@/components/Chrome";
export default function Help() {
  return <main className="wrap">
    <h1 className="h">FLASH<b style={{color:"#ff5a1f"}}>DROP</b></h1>
    <section className="sheet"><h2>Help & Support</h2>
      <p className="muted">Watch a reel, open the recipe, tick ingredients you already have in Smart Pantry, add the kit to cart and pay cash on delivery. Online payment and live courier GPS are not connected yet — we will not fake them.</p></section>
    <section className="sheet"><h2>About</h2><p className="muted">FlashDrop: Asian + Indian recipe reels with measured ingredient kits, Smart Pantry, cooking companion and COD ordering, in 8 languages.</p></section>
    <section className="sheet"><h2>Terms</h2><p className="muted">Prices are shown before checkout and re-checked on the server. Kit contents depend on stock. Delivery areas and slots are confirmed by the business before launch.</p></section>
    <section className="sheet"><h2>Privacy</h2><p className="muted">Google login is used for your account. Your orders, cart and comments are linked to your account. Saved addresses in this version stay on your device.</p></section>
    <section className="sheet"><h2>Refund Policy</h2><p className="muted">COD orders can be refused at delivery if items are missing or damaged; report issues the same day for replacement or refund of any amount paid.</p></section>
    <BottomNav active="profile"/></main>;
}
