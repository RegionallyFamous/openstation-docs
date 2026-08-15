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
	TerminalSquare,
	TestTube2,
	X,
} from 'lucide-react';
import { docBySlug, docs, hrefFor, navGroups, resolveMarkdownHref, type DocRecord } from './content';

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
	return (
		<svg className="brand-mark" viewBox="0 0 80 80" aria-hidden="true">
			<path d="M38.792 0.0186131C60.8846 -0.649069 79.3313 16.7291 79.9824 38.8223C80.6326 60.8921 63.2773 79.3149 41.208 79.9815C19.1385 80.6488 0.702853 63.3074 0.0195305 41.2383C-0.66441 19.1462 16.6995 0.686396 38.792 0.0186131ZM38.71 9.36236C35.8339 7.89166 32.7628 8.23954 29.8555 9.28033C12.6582 14.7114 3.37017 33.8997 9.45508 50.8067C11.0384 55.2047 13.565 59.4989 16.9609 62.7842C21.6294 67.5336 27.6536 70.7223 34.2061 71.9112C37.0214 72.4165 41.0083 73.0707 43.2295 70.7891C46.4143 67.5174 44.115 64.4383 43.1133 60.8419C42.137 57.2757 41.6165 53.6009 41.5635 49.9044C41.5398 46.776 42.201 42.473 42.8252 39.3565C44.2979 32.0039 46.892 24.7246 44.5537 17.2452C43.5137 14.0551 41.8086 10.9469 38.71 9.36236Z" />
		</svg>
	);
}

function Header( { onSearch, onMenu }: { onSearch: () => void; onMenu: () => void } ) {
	return (
		<header className="site-header">
			<a className="brand" href="#/" aria-label="OpenStation documentation home"><Logo /><span>OpenStation</span><em>docs</em></a>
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
			<div className="sidebar-head"><span>Browse the docs</span><button onClick={ onClose } aria-label="Close navigation"><X /></button></div>
			<a className={ `nav-home ${ ! current ? 'active' : '' }` } href="#/" onClick={ onClose }><BookOpen size={ 16 }/> Documentation home</a>
			{ navGroups.map( ( group ) => {
				const groupIsActive = group.sections.some( ( section ) => section.docs.some( ( doc ) => doc.slug === current ) );
				const AudienceIcon = group.audience === 'user' ? MonitorUp : Code2;
				return (
					<section className={ `audience-nav ${ group.audience } ${ groupIsActive ? 'active' : '' }` } key={ group.audience }>
						<div className="audience-nav-head"><AudienceIcon size={ 17 }/><div><strong>{ group.name }</strong><span>{ group.description }</span></div></div>
						{ group.sections.map( ( section, index ) => (
							<details key={ section.name } open={ section.docs.some( ( doc ) => doc.slug === current ) || index === 0 }>
								<summary>{ section.name }<span>{ section.docs.length }</span><ChevronDown size={ 14 }/></summary>
								<div className="nav-list">
									{ section.docs.map( ( doc ) => <a key={ doc.slug } className={ doc.slug === current ? 'active' : '' } href={ hrefFor( doc.slug ) } onClick={ onClose }>{ doc.title }</a> ) }
								</div>
							</details>
						) ) }
					</section>
				);
			} ) }
			<div className="sidebar-foot"><span className="signal-dot" /> Checked against <code>a24da7c</code></div>
		</aside>
	);
}

function Home() {
	const guide = ( slug: string ) => hrefFor( `guides/${ slug }` );
	useEffect( () => {
		document.title = 'OpenStation Docs';
		window.scrollTo( 0, 0 );
	}, [] );
	return (
		<main className="home">
			<section className="hero grid-section">
				<div className="eyebrow"><span className="signal-dot"/> OpenStation documentation · version 1.1.0</div>
				<h1>Docs for the people who use OpenStation <span>and the people who build for it.</span></h1>
				<p>If you're using OpenStation day to day, start with the product guides. If you're making something for it, the builder docs lead to setup, APIs, examples, and project internals.</p>
				<div className="hero-actions">
					<a className="button primary" href={ guide( 'welcome' ) }>Use OpenStation <ArrowRight size={ 17 }/></a>
					<a className="button secondary" href={ guide( 'system-overview' ) }>Build for OpenStation</a>
				</div>
				<div className="hero-proof" aria-label="Documentation audit results">
					<div><strong>4,319</strong><span>JS tests passed</span></div>
					<div><strong>2,196</strong><span>PHP tests passed</span></div>
					<div><strong>{ docs.length }</strong><span>docs indexed</span></div>
					<div><strong>1.1.0</strong><span>repo version</span></div>
				</div>
			</section>

			<section className="home-section audience-paths">
				<div className="section-intro"><span>Choose a path</span><h2>What are you here to do?</h2><p>Start with the product guides if you run OpenStation. Choose the builder docs if you make plugins, themes, integrations, or contributions.</p></div>
				<div className="path-grid">
					<article className="path-card user">
						<div className="path-card-title"><MonitorUp/><div><span>Product guides</span><h3>Use OpenStation</h3><p>Install it, learn the desktop, arrange your work, personalize it, and find help when something feels off.</p></div></div>
						<nav className="path-links" aria-label="Use OpenStation shortcuts">
							<a href={ guide( 'welcome' ) }>Start here <ArrowRight size={ 14 }/></a>
							<a href={ guide( 'install-and-first-run' ) }>Install and first run</a>
							<a href={ guide( 'product-tour' ) }>Take the product tour</a>
							<a href={ guide( 'windows-and-spaces' ) }>Work with windows and Spaces</a>
							<a href={ guide( 'troubleshooting' ) }>Troubleshoot a problem</a>
						</nav>
					</article>
					<article className="path-card developer">
						<div className="path-card-title"><Code2/><div><span>Builder docs</span><h3>Build for OpenStation</h3><p>Set up the repository, understand the architecture, register extensions, and work from tested examples.</p></div></div>
						<nav className="path-links" aria-label="Build for OpenStation shortcuts">
							<a href={ guide( 'system-overview' ) }>Builder overview <ArrowRight size={ 14 }/></a>
							<a href={ hrefFor( 'repo/getting-started' ) }>Set up a development copy</a>
							<a href={ hrefFor( 'repo/api-index' ) }>Browse the API index</a>
							<a href={ hrefFor( 'repo/examples/README' ) }>Use an example</a>
							<a href={ guide( 'contributing' ) }>Contribute to the project</a>
						</nav>
					</article>
				</div>
			</section>

			<section className="home-section tour-strip">
				<div className="section-intro"><span>For people using OpenStation</span><h2>See how it changes wp-admin</h2><p>These screenshots come from the live WordPress Playground demo and show the product running with normal WordPress screens.</p></div>
				<div className="screenshot-grid">
					<figure className="shot shot-wide"><img src="./screenshots/openstation-multi-window.png" alt="Dashboard, Posts, and Media open as overlapping OpenStation windows"/><figcaption><strong>WordPress screens in movable windows</strong><span>Dashboard, Posts, and Media keep their familiar WordPress behavior.</span></figcaption></figure>
					<figure className="shot"><img src="./screenshots/openstation-spaces-overview.png" alt="OpenStation Spaces overview showing three windows"/><figcaption><strong>Windows and Spaces at a glance</strong><span>See what's open and switch between virtual desktops.</span></figcaption></figure>
					<figure className="shot"><img src="./screenshots/openstation-preferences.png" alt="OpenStation Preferences appearance panel"/><figcaption><strong>Preferences in one place</strong><span>Manage appearance, themes, windows, apps, features, and components.</span></figcaption></figure>
				</div>
				<a className="text-link" href={ guide( 'product-tour' ) }>Take the product tour <ArrowRight size={ 15 }/></a>
			</section>

			<section className="home-section feature-map builder-shortcuts">
				<div className="section-intro"><span>For people building with OpenStation</span><h2>Get to the technical details quickly</h2><p>Begin with the system overview, then move into the reference or a working example.</p></div>
				<div className="feature-cards">
					<Feature icon={ Layers3 } title="Architecture" copy="Learn how the shell, iframe and native windows, registries, bridges, persistence, and lifecycle fit together." href={ guide( 'system-overview' ) }/>
					<Feature icon={ Boxes } title="APIs and hooks" copy="Find the JavaScript API, PHP hooks, components, bridge messages, window lifecycle, and extension points." href={ hrefFor( 'repo/api-index' ) }/>
					<Feature icon={ FileCode2 } title="Examples and recipes" copy="Start from focused examples for windows, dock items, files, actions, settings, themes, widgets, and integrations." href={ hrefFor( 'repo/examples/README' ) }/>
					<Feature icon={ TestTube2 } title="Testing" copy="Run Vitest, WordPress PHPUnit, PHPCS, TypeScript checks, production builds, and the browser regression flow." href={ guide( 'testing' ) }/>
					<Feature icon={ TerminalSquare } title="Contributing" copy="Set up the project, work with generated assets, follow repository conventions, and prepare a pull request." href={ guide( 'contributing' ) }/>
					<Feature icon={ Code2 } title="JavaScript reference" copy="Look up the typed wp.os surface, window methods, registries, events, and compatibility details." href={ hrefFor( 'repo/javascript-reference' ) }/>
				</div>
			</section>

			<section className="home-section status-panel">
				<div><span className="eyebrow">Documentation checks</span><h2>How these docs were verified</h2><p>They cover repository commit <code>a24da7c0b0d</code>, reviewed August 15, 2026. We inspected the source and tests, ran the build pipeline, and worked through the live product in WordPress Playground.</p></div>
				<ul>
					<li><Check/> 346 Vitest files / 4,319 tests passed</li>
					<li><Check/> 2,196 PHPUnit tests / 6,955 assertions passed</li>
					<li><Check/> PHP coding standards passed across 208 files</li>
					<li><Check/> TypeScript, ESLint, and all production bundles passed</li>
					<li><Check/> Dashboard, multi-window, Spaces, and Preferences flows observed</li>
				</ul>
			</section>

			<section className="final-cta grid-section"><Logo/><h2>Ready to get started?</h2><p>Open the product guide or head to the builder docs.</p><div><a className="button primary" href={ guide( 'welcome' ) }>Use OpenStation</a><a className="button secondary" href={ guide( 'system-overview' ) }>Build for OpenStation <ArrowRight size={ 15 }/></a></div></section>
			<footer><span>OpenStation documentation · Updated for version 1.1.0.</span><a href="https://github.com/RegionallyFamous/openstation-docs" target="_blank">Improve these docs <ExternalLink size={ 12 }/></a></footer>
		</main>
	);
}

function Feature( { icon: Icon, title, copy, href }: { icon: typeof Layers3; title: string; copy: string; href: string } ) {
	return <a className="feature-card" href={ href }><Icon/><h3>{ title }</h3><p>{ copy }</p><span>Read more <ArrowRight size={ 14 }/></span></a>;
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
		document.title = `${ doc.title } · OpenStation Docs`;
		window.requestAnimationFrame( () => {
			if ( anchor ) document.getElementById( decodeURIComponent( anchor ) )?.scrollIntoView();
			else window.scrollTo( 0, 0 );
		} );
	}, [ doc, anchor ] );

	return (
		<main className="doc-shell">
			<article className="doc-article">
				<div className={ `doc-meta ${ doc.audience }` }><span>{ doc.audience === 'user' ? 'Use OpenStation' : 'Build for OpenStation' }</span><span>{ doc.section }</span><span>Version 1.1.0</span>{ doc.kind !== 'guide' && <a href={ sourceUrlFor( doc.slug ) } target="_blank">View source <ExternalLink size={ 12 }/></a> }</div>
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
				<div className="doc-end"><span className="signal-dot"/><strong>That's the end of this page.</strong><a href="#/">Back to the documentation home</a></div>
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
	return <div className="search-backdrop" onMouseDown={ onClose }><section className="search-palette" role="dialog" aria-modal="true" aria-label="Search documentation" onMouseDown={ ( event ) => event.stopPropagation() }><div className="search-input"><Search/><input ref={ inputRef } value={ query } onChange={ ( event ) => setQuery( event.target.value ) } placeholder="Search windows, themes, APIs, troubleshooting…"/><button onClick={ onClose } aria-label="Close search"><X/></button></div><div className="search-results">{ results.length ? results.map( ( doc ) => <a key={ doc.slug } href={ hrefFor( doc.slug ) } onClick={ onClose }><span>{ doc.audience === 'user' ? 'Use OpenStation' : 'Build for OpenStation' } · { doc.section }</span><strong>{ doc.title }</strong><p>{ doc.description }</p></a> ) : <div className="no-results"><Command/><strong>No results found</strong><span>Try a shorter or more general search.</span></div> }</div></section></div>;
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
	return <><Header onSearch={ () => setSearchOpen( true ) } onMenu={ () => setNavOpen( true ) }/><div className="app-layout"><Sidebar current={ doc?.slug } open={ navOpen } onClose={ () => setNavOpen( false ) }/><div className={ `content-area ${ route.page === 'home' ? 'is-home' : '' }` }>{ route.page === 'home' ? <Home/> : doc ? <DocPage doc={ doc } anchor={ route.anchor }/> : <main className="not-found"><span>404</span><h1>We couldn't find that page.</h1><p>It may have moved or the address may be incomplete.</p><a className="button primary" href="#/">Go to the documentation home</a></main> }</div></div><SearchPalette open={ searchOpen } onClose={ () => setSearchOpen( false ) }/></>;
}
