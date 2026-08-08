'use client'
import { useState } from 'react'

const TABS = [
  { id: 'html',  label: 'site.html' },
  { id: 'react', label: 'App.jsx' },
  { id: 'css',   label: 'style.css' },
  { id: 'wp',    label: 'functions.php' },
]

const CODE = {
  html: `<span class="t">&lt;header</span> <span class="a">class</span>=<span class="s">"site-header"</span><span class="t">&gt;</span>
  <span class="t">&lt;h1&gt;</span>Your Business Name<span class="t">&lt;/h1&gt;</span>
  <span class="t">&lt;p&gt;</span>What you do, in one clear line.<span class="t">&lt;/p&gt;</span>
<span class="t">&lt;/header&gt;</span>

<span class="t">&lt;section</span> <span class="a">class</span>=<span class="s">"hero"</span><span class="t">&gt;</span>
  <span class="t">&lt;a</span> <span class="a">href</span>=<span class="s">"#contact"</span> <span class="a">class</span>=<span class="s">"btn"</span><span class="t">&gt;</span>
    Book now
  <span class="t">&lt;/a&gt;</span>
<span class="t">&lt;/section&gt;</span>

<span class="c">&lt;!-- built by sarath.s --&gt;</span><span class="cur"></span>`,

  react: `<span class="k">export default function</span> <span class="n">Hero</span>() {
  <span class="k">const</span> bookCall = () =&gt; <span class="n">setModal</span>(<span class="k">true</span>);

  <span class="k">return</span> (
    <span class="t">&lt;section</span> <span class="a">className</span>=<span class="s">"hero"</span><span class="t">&gt;</span>
      <span class="t">&lt;h1&gt;</span>Fast. Custom. Yours.<span class="t">&lt;/h1&gt;</span>
      <span class="t">&lt;Button</span> <span class="a">onClick</span>=<span class="s">{bookCall}</span><span class="t">&gt;</span>
        Book a call
      <span class="t">&lt;/Button&gt;</span>
    <span class="t">&lt;/section&gt;</span>
  );
}
<span class="c">// built by sarath.s</span><span class="cur"></span>`,

  css: `<span class="t">.btn-primary</span> {
  <span class="a">background</span>: <span class="s">#1E6B6A</span>;
  <span class="a">border-radius</span>: <span class="s">8px</span>;
  <span class="a">padding</span>: <span class="s">13px 26px</span>;
  <span class="a">transition</span>: <span class="s">transform .15s ease</span>;
}

<span class="t">.btn-primary</span><span class="t">:hover</span> {
  <span class="a">transform</span>: <span class="s">translateY(-2px)</span>;
  <span class="a">box-shadow</span>: <span class="s">0 10px 28px #1E6B6A26</span>;
}

<span class="c">/* built by sarath.s */</span><span class="cur"></span>`,

  wp: `<span class="k">function</span> <span class="n">update_hero_image</span>(<span class="a">$post_id</span>) {
  <span class="c">// swap image — no rebuild needed</span>
  <span class="n">set_post_thumbnail</span>(
    <span class="a">$post_id</span>,
    <span class="s">'new-photo.jpg'</span>
  );
}

<span class="n">add_action</span>(<span class="s">'save_post'</span>, <span class="s">'update_hero_image'</span>);
<span class="c">// built by sarath.s</span><span class="cur"></span>`,
}

export default function CodeEditor() {
  const [active, setActive] = useState('html')

  return (
    <div className="editor">
      <div className="editor-bar" role="tablist" aria-label="Code previews">
        <div className="editor-dots">
          <div className="dot r"></div>
          <div className="dot y"></div>
          <div className="dot g"></div>
        </div>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn${active === tab.id ? ' active' : ''}`}
            onClick={() => setActive(tab.id)}
            role="tab"
            aria-selected={active === tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="editor-body">
        <div
          className="editor-pane active"
          dangerouslySetInnerHTML={{ __html: CODE[active] }}
        />
      </div>
    </div>
  )
}
