import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import {
	ArrowRight,
	BookOpen,
	Boxes,
	Check,
	ChevronDown,
	Code2,
	Command,
	ExternalLink,
	FileCode2,
	Github,
	Layers3,
	Menu,
	MonitorUp,
	Search,
	Sparkles,
	TerminalSquare,
	TestTube2,
	X,
} from 'lucide-react';
import { docBySlug, docs, hrefFor, navSections, resolveMarkdownHref, type DocRecord } from './content';

type Route = { page: 'home' } | { page: 'docs'; slug: string; anchor?: string };

function getRoute(): Route {
	const hash = window.location.hash.replace( /^#\/?/, '' );
	if ( hash.startsWith( 'docs/' ) ) {
		const [ slug, anchor ] = hash.slice( 5 ).split( '#', 2 );
		return { page: 'docs', slug, anchor };
	}
	return { page: 'home' };
}

function Logo() {
	return <span className="brand-mark" aria-hidden="true"><span /></span>;
}

function Header( { onSearch, onMenu }: { onSearch: () => void; onMenu: () => void } ) {
	return (
		<header className="site-header">
			<a className="brand" href="#/" aria-label="OpenStation Field Manual home"><Logo /><span>OpenStation</span><em>docs</em></a>
			<button className="search-trigger" onClick={ onSearch }><Search size={ 16 }/><span>Search all docs</span><kbd>⌘ K</kbd></button>
			<nav className="header-links" aria-label="Primary">
				<a href="https://openstation.me" target="_blank">OpenStation.me <ExternalLink size={ 13 }/></a>
				<a href="https://github.com/WordPress/openstation" target="_blank"><Github size={ 16 }/> GitHub</a>
			</nav>
			<button className="mobile-menu" aria-label="Open navigation" onClick={ onMenu }><Menu /></button>
		</header>
	);
}

function Sidebar( { current, open, onClose }: { current?: string; open: boolean; onClose: () => void } ) {
	return (
		<aside className={ `sidebar ${ open ? 'is-open' : '' }` }>
			<div className="sidebar-head"><span>Manual index</span><button onClick={ onClose } aria-label="Close navigation"><X /></button></div>
			<a className={ `nav-home ${ ! current ? 'active' : '' }` } href="#/" onClick={ onClose }><BookOpen size={ 16 }/> Start here</a>
			{ navSections.map( ( section, index ) => (
				<details key={ section.name } open={ index < 2 || section.docs.some( ( doc ) => doc.slug === current ) }>
					<summary>{ section.name }<span>{ section.docs.length }</span><ChevronDown size={ 14 }/></summary>
					<div className="nav-list">
						{ section.docs.map( ( doc ) => <a key={ doc.slug } className={ doc.slug === current ? 'active' : '' } href={ hrefFor( doc.slug ) } onClick={ onClose }>{ doc.title }</a> ) }
					</div>
				</details>
			) ) }
			<div className="sidebar-foot"><span className="signal-dot" /> Audited against <code>a24da7c</code></div>
		</aside>
	);
}

function Home() {
	const guide = ( slug: string ) => hrefFor( `guides/${ slug }` );
	useEffect( () => {
		document.title = 'OpenStation Field Manual';
		window.scrollTo( 0, 0 );
	}, [] );
	return (
		<main className="home">
			<section className="hero grid-section">
				<div className="eyebrow"><span className="signal-dot"/> Field manual · OpenStation 1.1.0</div>
				<h1>The operating manual for your <span>WordPress operating system.</span></h1>
				<p>From “where did my admin menu go?” to building native windows, themes, AI abilities, and cross-window protocols. All the knobs. None of the fog machine.</p>
				<div className="hero-actions">
					<a className="button primary" href={ guide( 'install-and-first-run' ) }>Install & launch <ArrowRight size={ 17 }/></a>
					<a className="button secondary" href={ guide( 'system-overview' ) }>Tour the architecture</a>
				</div>
				<div className="hero-proof" aria-label="Documentation audit results">
					<div><strong>4,319</strong><span>JS tests passed</span></div>
					<div><strong>2,196</strong><span>PHP tests passed</span></div>
					<div><strong>{ docs.length }</strong><span>docs indexed</span></div>
					<div><strong>1.1.0</strong><span>repo version</span></div>
				</div>
			</section>

			<section className="home-section">
				<div className="section-intro"><span>Choose your airlock</span><h2>Use it. Extend it. Understand it.</h2><p>Two tracks, one station, significantly fewer mysterious blinking lights.</p></div>
				<div className="path-grid">
					<a className="path-card user" href={ guide( 'product-tour' ) }><MonitorUp/><div><span>For people using OpenStation</span><h3>Make wp-admin feel like yours</h3><p>Windows, Spaces, the dock, shortcuts, themes, files, widgets, Mio, and the emergency hatch back to classic admin.</p></div><ArrowRight/></a>
					<a className="path-card developer" href={ hrefFor( 'repo/getting-started' ) }><Code2/><div><span>For plugin authors</span><h3>Build for the desktop</h3><p>Register native windows, commands, components, hooks, wallpapers, widgets, themes, files, and activity channels.</p></div><ArrowRight/></a>
				</div>
			</section>

			<section className="home-section tour-strip">
				<div className="section-intro"><span>Product tour</span><h2>Real WordPress. Real windows.</h2><p>Captured from the live Playground demo while exercising the product—not arranged by a mockup department with suspiciously perfect sample data.</p></div>
				<div className="screenshot-grid">
					<figure className="shot shot-wide"><img src="./screenshots/openstation-multi-window.png" alt="Dashboard, Posts, and Media open as overlapping OpenStation windows"/><figcaption><strong>Every admin screen, still itself.</strong><span>Dashboard, Posts, and Media keep their WordPress behavior inside movable windows.</span></figcaption></figure>
					<figure className="shot"><img src="./screenshots/openstation-spaces-overview.png" alt="OpenStation Spaces overview showing three windows"/><figcaption><strong>Overview without the archaeology.</strong><span>See every open window and switch virtual desktops.</span></figcaption></figure>
					<figure className="shot"><img src="./screenshots/openstation-preferences.png" alt="OpenStation Preferences appearance panel"/><figcaption><strong>The knobs have labels.</strong><span>Appearance, themes, windows, apps, features, and components live in one native panel.</span></figcaption></figure>
				</div>
				<a className="text-link" href={ guide( 'product-tour' ) }>Take the guided tour <ArrowRight size={ 15 }/></a>
			</section>

			<section className="home-section feature-map">
				<div className="section-intro"><span>Map of the station</span><h2>Big system. Useful map.</h2></div>
				<div className="feature-cards">
					<Feature icon={ Layers3 } title="Shell & windows" copy="Iframe and native windows, tabs, drag, resize, snap, fullscreen, detach, restore, and lifecycle events." href={ guide( 'windows-and-spaces' ) }/>
					<Feature icon={ Boxes } title="Surfaces & registries" copy="Dock, taskbar, icons, widgets, wallpapers, themes, commands, palettes, games, settings tabs, and window chrome." href={ hrefFor( 'repo/api-index' ) }/>
					<Feature icon={ Sparkles } title="AI & agents" copy="Optional Copilot, read-only abilities, user-backed agents, capability ceilings, persisted conversations, and explicit trust boundaries." href={ guide( 'ai-and-agents' ) }/>
					<Feature icon={ TestTube2 } title="Quality & tests" copy="Vitest + jsdom, WordPress PHPUnit, PHPCS, TypeScript, full multi-bundle builds, and a real-browser editor-preview regression." href={ guide( 'testing' ) }/>
					<Feature icon={ TerminalSquare } title="Setup & contribution" copy="Node 24, wp-env, isolated QA and test stacks, build targets, generated assets, package scripts, release checks, and PR rules." href={ guide( 'contributing' ) }/>
					<Feature icon={ FileCode2 } title="Reference library" copy="Hundreds of stable and experimental PHP hooks, the typed wp.os API, bridge messages, recipes, migrations, algorithms, and caveats." href={ hrefFor( 'repo/javascript-reference' ) }/>
				</div>
			</section>

			<section className="home-section status-panel">
				<div><span className="eyebrow">Evidence, not vibes</span><h2>What was actually checked</h2><p>Repository commit <code>a24da7c0b0d</code>, captured August 15, 2026. Source and docs were inspected broadly, the build pipeline ran end to end, and the live product was exercised in WordPress Playground.</p></div>
				<ul>
					<li><Check/> 346 Vitest files / 4,319 tests passed</li>
					<li><Check/> 2,196 PHPUnit tests / 6,955 assertions passed</li>
					<li><Check/> PHP coding standards passed across 208 files</li>
					<li><Check/> TypeScript, ESLint, and all production bundles passed</li>
					<li><Check/> Dashboard, multi-window, Spaces, and Preferences flows observed</li>
				</ul>
			</section>

			<section className="final-cta grid-section"><Logo/><h2>Dock your wp-admin.<br/><span>Keep the manual nearby.</span></h2><div><a className="button primary" href={ guide( 'install-and-first-run' ) }>Start with the plugin</a><a className="button secondary" href="https://github.com/WordPress/openstation" target="_blank">Read the source <ExternalLink size={ 15 }/></a></div></section>
			<footer><span>OpenStation Field Manual · Source-backed, Spacefast-ready.</span><span>Built with Geist, starlight, and a healthy respect for <code>desktop_mode_*</code>.</span></footer>
		</main>
	);
}

function Feature( { icon: Icon, title, copy, href }: { icon: typeof Layers3; title: string; copy: string; href: string } ) {
	return <a className="feature-card" href={ href }><Icon/><h3>{ title }</h3><p>{ copy }</p><span>Open chapter <ArrowRight size={ 14 }/></span></a>;
}

function sourceUrlFor( slug: string ) {
	const path = slug.replace( /^repo\//, '' );
	if ( path === 'project-readme' ) return 'https://github.com/WordPress/openstation/blob/trunk/README.md';
	if ( path === 'wordpress-readme' ) return 'https://github.com/WordPress/openstation/blob/trunk/readme.txt';
	if ( path === 'editor-preview-regression' ) return 'https://github.com/WordPress/openstation/blob/trunk/tests/e2e/editor-preview/README.md';
	if ( ! slug.startsWith( 'repo/' ) ) return `https://github.com/WordPress/openstation/blob/trunk/${ slug }.md`;
	return `https://github.com/WordPress/openstation/blob/trunk/docs/${ path }.md`;
}

function DocPage( { doc, anchor }: { doc: DocRecord; anchor?: string } ) {
	useEffect( () => {
		document.title = `${ doc.title } · OpenStation Field Manual`;
		window.requestAnimationFrame( () => {
			if ( anchor ) document.getElementById( decodeURIComponent( anchor ) )?.scrollIntoView();
			else window.scrollTo( 0, 0 );
		} );
	}, [ doc, anchor ] );

	return (
		<main className="doc-shell">
			<article className="doc-article">
				<div className="doc-meta"><span>{ doc.section }</span><span>OpenStation 1.1.0</span>{ doc.kind !== 'guide' && <a href={ sourceUrlFor( doc.slug ) } target="_blank">View source <ExternalLink size={ 12 }/></a> }</div>
				<ReactMarkdown
					remarkPlugins={ [ remarkGfm ] }
					rehypePlugins={ [ rehypeSlug, [ rehypeAutolinkHeadings, { behavior: 'wrap' } ] ] }
					components={ {
						a: ( { href, children, ...props } ) => {
							const resolved = resolveMarkdownHref( doc.slug, href );
							const external = Boolean( resolved?.startsWith( 'http' ) );
							return <a href={ resolved } target={ external ? '_blank' : undefined } rel={ external ? 'noreferrer' : undefined } { ...props }>{ children }{ external && <ExternalLink className="inline-icon" size={ 12 }/> }</a>;
						},
						img: ( { src, alt, ...props } ) => <img src={ src } alt={ alt ?? '' } loading="lazy" { ...props } />,
						pre: ( { children } ) => <CodeBlock>{ children }</CodeBlock>,
					} }
				>{ doc.content }</ReactMarkdown>
				<div className="doc-end"><span className="signal-dot"/><strong>End of line.</strong><span>No windows were minimized in the making of this chapter.</span></div>
			</article>
			{ doc.headings.length > 2 && <nav className="toc" aria-label="On this page"><strong>On this page</strong>{ doc.headings.slice( 0, 14 ).map( ( heading ) => <a className={ heading.depth === 3 ? 'nested' : '' } href={ hrefFor( doc.slug, `#${ heading.id }` ) } key={ heading.id }>{ heading.text }</a> ) }</nav> }
		</main>
	);
}

function CodeBlock( { children }: { children: ReactNode } ) {
	const ref = useRef<HTMLPreElement>( null );
	const [ copied, setCopied ] = useState( false );
	const copy = async () => {
		await navigator.clipboard.writeText( ref.current?.innerText ?? '' );
		setCopied( true );
		window.setTimeout( () => setCopied( false ), 1200 );
	};
	return <div className="code-wrap"><button onClick={ copy }>{ copied ? 'Copied' : 'Copy' }</button><pre ref={ ref }>{ children }</pre></div>;
}

function SearchPalette( { open, onClose }: { open: boolean; onClose: () => void } ) {
	const [ query, setQuery ] = useState( '' );
	const inputRef = useRef<HTMLInputElement>( null );
	useEffect( () => { if ( open ) window.setTimeout( () => inputRef.current?.focus(), 0 ); else setQuery( '' ); }, [ open ] );
	const results = useMemo( () => {
		const needle = query.trim().toLocaleLowerCase();
		if ( ! needle ) return docs.slice( 0, 10 );
		return docs.map( ( doc ) => {
			const titleScore = doc.title.toLocaleLowerCase().includes( needle ) ? 50 : 0;
			const hits = doc.searchText.split( needle ).length - 1;
			return { doc, score: titleScore + Math.min( hits, 20 ) };
		} ).filter( ( item ) => item.score > 0 ).sort( ( a, b ) => b.score - a.score ).slice( 0, 12 ).map( ( item ) => item.doc );
	}, [ query ] );
	if ( ! open ) return null;
	return <div className="search-backdrop" onMouseDown={ onClose }><section className="search-palette" role="dialog" aria-modal="true" aria-label="Search documentation" onMouseDown={ ( event ) => event.stopPropagation() }><div className="search-input"><Search/><input ref={ inputRef } value={ query } onChange={ ( event ) => setQuery( event.target.value ) } placeholder="Try “register window”, “Mio”, or “why is desktop_mode still here?”"/><button onClick={ onClose }><X/></button></div><div className="search-results">{ results.length ? results.map( ( doc ) => <a key={ doc.slug } href={ hrefFor( doc.slug ) } onClick={ onClose }><span>{ doc.section }</span><strong>{ doc.title }</strong><p>{ doc.description }</p></a> ) : <div className="no-results"><Command/><strong>No signal found.</strong><span>Try fewer words. The station is large but not psychic.</span></div> }</div></section></div>;
}

export function App() {
	const [ route, setRoute ] = useState<Route>( getRoute );
	const [ searchOpen, setSearchOpen ] = useState( false );
	const [ navOpen, setNavOpen ] = useState( false );
	useEffect( () => {
		const update = () => setRoute( getRoute() );
		window.addEventListener( 'hashchange', update );
		const keys = ( event: KeyboardEvent ) => {
			if ( ( event.metaKey || event.ctrlKey ) && event.key.toLocaleLowerCase() === 'k' ) { event.preventDefault(); setSearchOpen( true ); }
			if ( event.key === 'Escape' ) { setSearchOpen( false ); setNavOpen( false ); }
		};
		window.addEventListener( 'keydown', keys );
		return () => { window.removeEventListener( 'hashchange', update ); window.removeEventListener( 'keydown', keys ); };
	}, [] );
	const doc = route.page === 'docs' ? docBySlug.get( route.slug ) : undefined;
	return <><Header onSearch={ () => setSearchOpen( true ) } onMenu={ () => setNavOpen( true ) }/><div className="app-layout"><Sidebar current={ doc?.slug } open={ navOpen } onClose={ () => setNavOpen( false ) }/><div className={ `content-area ${ route.page === 'home' ? 'is-home' : '' }` }>{ route.page === 'home' ? <Home/> : doc ? <DocPage doc={ doc } anchor={ route.anchor }/> : <main className="not-found"><span>404 · Wrong platform</span><h1>This train does not stop here.</h1><p>The page may have moved, or the slug took an unscheduled virtual desktop.</p><a className="button primary" href="#/">Return to the manual</a></main> }</div></div><SearchPalette open={ searchOpen } onClose={ () => setSearchOpen( false ) }/></>;
}
