import Link from "next/link";
import { ArrowRight, Menu, Search, ShoppingBag } from "lucide-react";
import pages from "@/data/pages.json";

type Page = (typeof pages)[number];

export function Header() {
  const nav = [
    ["Trang chủ", "/"], ["Sản phẩm", "/collections/all"], ["Dịch vụ", "/dich-vu"],
    ["Tin tức", "/tin-tuc"], ["Giới thiệu", "/gioi-thieu"], ["Liên hệ", "/lien-he"],
  ];
  return <><div className="topline"><div className="wrap topline-inner"><span>Chăm sóc xe chuẩn detailing</span><span>Hotline: <a href="tel:1900636426">1900 636 426</a></span></div></div><header className="site-header"><div className="wrap header-inner"><Link href="/" className="brand"><img src="/images/logo.webp" alt="Wolf Detailing" /></Link><nav className="desktop-nav">{nav.map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</nav><div className="header-actions"><Link href="/collections/all" aria-label="Tìm sản phẩm"><Search /></Link><Link href="/collections/all" aria-label="Cửa hàng"><ShoppingBag /></Link><details className="mobile-nav"><summary aria-label="Mở menu"><Menu /></summary><div className="mobile-menu">{nav.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div></details></div></div></header></>;
}

export function Footer() {
 return <footer className="site-footer"><div className="wrap footer-grid"><div><img className="footer-logo" src="/images/footer-logo.webp" alt="Wolf Detailing"/><p>Chăm sóc xe chuyên nghiệp, hoàn hảo từng chi tiết.</p></div><div><h3>Liên kết</h3><Link href="/gioi-thieu">Giới thiệu</Link><Link href="/collections/all">Sản phẩm</Link><Link href="/tin-tuc">Tin tức</Link></div><div><h3>Hỗ trợ khách hàng</h3><Link href="/lien-he">Liên hệ</Link><Link href="/chinh-sach-bao-hanh">Chính sách bảo hành</Link><Link href="/chinh-sach-doi-tra">Chính sách đổi trả</Link></div><div><h3>Thông tin liên hệ</h3><p>Hotline: <a href="tel:1900636426">1900 636 426</a></p><p>Website bán lẻ sản phẩm và dịch vụ chăm sóc xe.</p></div></div><div className="wrap footer-credit">© Wolf Detailing · Design &amp; development by <a href="https://nadtech.app/">NAD</a></div></footer>;
}

function ProductCard({item}:{item:Page["products"][number]}) {
 return <Link className="product-card" href={item.href || "/collections/all"}><div className="product-image">{item.image?.src && <img src={item.image.src} alt={item.image.alt || item.title} loading="lazy"/>}</div><h3>{item.title}</h3><p>{item.text}</p><span className="card-link">Xem sản phẩm <ArrowRight size={15}/></span></Link>;
}
function ArticleCard({item}:{item:Page["posts"][number]}) {
 return <Link className="article-card" href={item.href || "/tin-tuc"}><div className="article-image">{item.image?.src && <img src={item.image.src} alt={item.image.alt || item.title} loading="lazy"/>}</div><div className="article-copy"><h3>{item.title}</h3><p>{item.text}</p><span>Đọc tiếp <ArrowRight size={15}/></span></div></Link>;
}
function Hero({page}:{page:Page}) {
 return <section className="page-hero" style={page.heroImage?.src ? {backgroundImage:`linear-gradient(90deg,rgba(8,12,16,.82),rgba(8,12,16,.12)),url("${page.heroImage.src}")`} : undefined}><div className="wrap"><p className="eyebrow">WOLF DETAILING</p><h1>{page.title}</h1><div className="crumb"><Link href="/">Trang chủ</Link>{page.breadcrumbs.slice(-1).map((x,i)=><span key={i}> / {x}</span>)}</div></div></section>;
}
function CardGrid({items,type}:{items:Page["products"]|Page["posts"];type:"product"|"post"}) {
 if (!items.length) return <p className="empty-note">Nội dung đang được cập nhật.</p>;
 return <div className="card-grid">{items.map((item,i)=>type==="product"?<ProductCard key={`${item.href}-${i}`} item={item as Page["products"][number]}/>:<ArticleCard key={`${item.href}-${i}`} item={item as Page["posts"][number]}/>)}</div>;
}
function Home({page}:{page:Page}) {
 const sections=page.content;
 const first=sections[0];
 return <main><section className="home-hero"><img src={first?.images?.[0]?.src || "/images/index_banner_1_img.webp"} alt="Chăm sóc xe Wolf Detailing"/><div className="home-hero-shade"/><div className="wrap home-hero-copy"><p className="eyebrow">WOLF DETAILING</p><h1>{first?.title || "Chăm sóc toàn diện - Hoàn hảo từng chi tiết"}</h1><p>{first?.text}</p><Link className="button" href="/dich-vu">Khám phá dịch vụ</Link></div></section><div className="wrap"><div className="feature-strip"><span>Sản phẩm chính hãng</span><span>Dịch vụ detailing chuyên nghiệp</span><span>Đội ngũ kỹ thuật tận tâm</span></div>{sections.slice(1).map((section,i)=><section className="content-section" key={i}><div className="section-heading"><p className="eyebrow">WOLF DETAILING</p><h2>{section.title}</h2>{section.text && <p>{section.text.slice(0,280)}</p>}</div>{section.products.length>0&&<CardGrid items={section.products} type="product"/>}{section.posts.length>0&&<CardGrid items={section.posts} type="post"/>}{section.products.length===0&&section.posts.length===0&&section.images.length>0&&<div className="image-row">{section.images.slice(0,4).map((img,j)=><img key={j} src={img.src} alt={img.alt||section.title} loading="lazy"/>)}</div>}</section>)}</div></main>;
}
function Detail({page}:{page:Page}) {
 return <><Hero page={page}/><main className="wrap page-content">{page.type.includes("product")&&<div className="detail-gallery">{page.heroImage?.src&&<img src={page.heroImage.src} alt={page.title}/>}<div><p className="eyebrow">SẢN PHẨM / DỊCH VỤ WOLF</p><h2>{page.title}</h2>{page.price&&<strong className="price">{page.price}</strong>}<p>{page.description}</p><Link className="button" href="/lien-he">Liên hệ tư vấn</Link></div></div>}{page.body&&<article className="rich-body" dangerouslySetInnerHTML={{__html:page.body}}/>}{page.content.length>0&&<div className="text-content">{page.content.map((block,i)=><p key={i}>{block.text}</p>)}</div>}{page.products.length>0&&<section className="content-section"><div className="section-heading"><h2>{page.type==="collection"?"Sản phẩm":"Sản phẩm liên quan"}</h2></div><CardGrid items={page.products} type="product"/></section>}{page.posts.length>0&&<section className="content-section"><div className="section-heading"><h2>Tin tức và kiến thức</h2></div><CardGrid items={page.posts} type="post"/></section>}{page.type==="page-pricing"&&<div className="pricing-grid">{page.pricing.map((table,i)=><section className="pricing-card" key={i}><h2>{table.title}</h2><div className="pricing-scroll"><table><tbody>{table.rows.map((row,j)=><tr key={j}>{row.map((cell,k)=>j===0?<th key={k}>{cell}</th>:<td key={k}>{cell}</td>)}</tr>)}</tbody></table></div></section>)}</div>}{page.type==="page-contact"&&<ContactForm contact={page.contact}/>}{page.type==="page-he-thong-cua-hang"&&<p className="empty-note">Thông tin chi nhánh không có trong bản lưu trang.</p>}</main></>;
}
function ContactForm({contact}:{contact:Page["contact"]}){return <div className="contact-layout"><section className="contact-details"><p className="eyebrow">THÔNG TIN LIÊN HỆ</p><h2>Chúng tôi luôn sẵn sàng hỗ trợ bạn</h2>{contact.map((item,i)=><p key={i}><b>{item.label}</b><br/>{item.label.toLowerCase().includes("hotline")?<a href={`tel:${(item.value.match(/\+?\d[\d .]{7,}\d/)?.[0] ?? item.value).replace(/[^0-9+]/g,"")}`}>{item.value}</a>:item.label.toLowerCase().includes("email")?<a href={`mailto:${item.value}`}>{item.value}</a>:item.value}</p>)}</section><form className="contact-form" action="mailto:nad.duyna@gmail.com" method="post" encType="text/plain"><div><p className="eyebrow">LIÊN HỆ</p><h2>Gửi liên hệ cho chúng tôi</h2><p>Vui lòng điền thông tin bên dưới.</p></div><label>Họ và tên<input name="name" required/></label><label>Số điện thoại<input name="phone" type="tel" required/></label><label>Email<input name="email" type="email"/></label><label>Nội dung<textarea name="message" rows={4}/></label><button className="button" type="submit">Gửi liên hệ</button></form></div>}
export function PageView({page}:{page:Page}) {if(page.type==="index")return <Home page={page}/>;return <Detail page={page}/>;}
