import GithubSlugger from 'github-slugger';

export type DocKind = 'guide' | 'reference' | 'recipe' | 'migration' | 'internal';

export type DocRecord = {
	slug: string;
	title: string;
	description: string;
	content: string;
	kind: DocKind;
	section: string;
	searchText: string;
	headings: Array< { depth: number; text: string; id: string } >;
};

const modules = import.meta.glob( './content/**/*.md', {
	eager: true,
	query: '?raw',
	import: 'default',
} ) as Record< string, string >;

const guideOrder = [
	'welcome',
	'install-and-first-run',
	'product-tour',
	'windows-and-spaces',
	'personalize',
	'files-and-collaboration',
	'ai-and-agents',
	'extensions',
	'system-overview',
	'caveats',
	'troubleshooting',
	'testing',
	'contributing',
];

const pinnedReferenceOrder = [
	'getting-started',
	'architecture',
	'api-index',
	'javascript-reference',
	'hooks-reference',
	'components-reference',
	'bridge-protocol',
	'event-driven-framework',
	'desktop-themes',
	'files-on-desktop',
	'folder-sharing',
	'pwa',
	'agents-security',
	'DEVELOPMENT',
	'RELEASE',
];

function stripMarkdown( value: string ): string {
	return value
		.replace( /```[\s\S]*?```/g, ' ' )
		.replace( /`([^`]+)`/g, '$1' )
		.replace( /!\[[^\]]*\]\([^)]*\)/g, ' ' )
		.replace( /\[([^\]]+)\]\([^)]*\)/g, '$1' )
		.replace( /[#>*_|~-]/g, ' ' )
		.replace( /\s+/g, ' ' )
		.trim();
}

function titleFrom( content: string, slug: string ): string {
	const match = content.match( /^#\s+(.+)$/m );
	return match?.[ 1 ]
		.replace( /[`*_]/g, '' )
		.trim() ?? slug.split( '/' ).pop()!.replaceAll( '-', ' ' );
}

function descriptionFrom( content: string ): string {
	const withoutTitle = content.replace( /^#\s+.+$/m, '' );
	const paragraphs = withoutTitle.split( /\n\s*\n/ );
	for ( const paragraph of paragraphs ) {
		const clean = stripMarkdown( paragraph );
		if ( clean.length > 45 && ! clean.startsWith( 'Status:' ) ) {
			return clean.length > 190 ? `${ clean.slice( 0, 187 ) }…` : clean;
		}
	}
	return 'OpenStation documentation, checked against the current repository.';
}

function headingsFrom( content: string ) {
	const slugger = new GithubSlugger();
	return content
		.split( '\n' )
		.map( ( line ) => line.match( /^(#{2,3})\s+(.+)$/ ) )
		.filter( Boolean )
		.map( ( match ) => {
			const text = match![ 2 ].replace( /[`*_]/g, '' ).replace( /\[(.*?)\]\(.*?\)/g, '$1' );
			return { depth: match![ 1 ].length, text, id: slugger.slug( text ) };
		} );
}

function classify( slug: string ): Pick< DocRecord, 'kind' | 'section' > {
	if ( slug.startsWith( 'guides/' ) ) return { kind: 'guide', section: 'Field guide' };
	if ( slug.startsWith( 'repo/examples/' ) ) return { kind: 'recipe', section: 'Recipes' };
	if ( slug.startsWith( 'repo/plans/' ) ) return { kind: 'internal', section: 'Plans & internals' };
	if ( slug.includes( '/migration-' ) ) return { kind: 'migration', section: 'Migration notes' };
	return { kind: 'reference', section: 'Developer reference' };
}

export const docs: DocRecord[] = Object.entries( modules ).map( ( [ path, content ] ) => {
	const slug = path.replace( /^\.\/content\//, '' ).replace( /\.md$/, '' );
	return {
		slug,
		title: titleFrom( content, slug ),
		description: descriptionFrom( content ),
		content,
		...classify( slug ),
		searchText: stripMarkdown( content ).toLocaleLowerCase(),
		headings: headingsFrom( content ),
	};
} ).sort( ( a, b ) => {
	const sectionOrder = [ 'Field guide', 'Developer reference', 'Recipes', 'Migration notes', 'Plans & internals' ];
	const sectionDifference = sectionOrder.indexOf( a.section ) - sectionOrder.indexOf( b.section );
	if ( sectionDifference ) return sectionDifference;
	if ( a.kind === 'guide' && b.kind === 'guide' ) {
		return guideOrder.indexOf( a.slug.replace( 'guides/', '' ) ) - guideOrder.indexOf( b.slug.replace( 'guides/', '' ) );
	}
	if ( a.kind === 'reference' && b.kind === 'reference' ) {
		const aIndex = pinnedReferenceOrder.indexOf( a.slug.replace( 'repo/', '' ) );
		const bIndex = pinnedReferenceOrder.indexOf( b.slug.replace( 'repo/', '' ) );
		if ( aIndex !== -1 || bIndex !== -1 ) return ( aIndex === -1 ? 999 : aIndex ) - ( bIndex === -1 ? 999 : bIndex );
	}
	return a.title.localeCompare( b.title );
} );

export const docBySlug = new Map( docs.map( ( doc ) => [ doc.slug, doc ] ) );

export function hrefFor( slug: string, anchor = '' ) {
	return `#/docs/${ slug }${ anchor }`;
}

export function resolveMarkdownHref( currentSlug: string, href = '' ) {
	if ( ! href || /^(?:https?:|mailto:|tel:|data:)/.test( href ) ) return href;
	if ( href.startsWith( '#' ) ) return hrefFor( currentSlug, href );
	const [ rawPath, rawHash ] = href.split( '#', 2 );
	if ( ! rawPath.endsWith( '.md' ) ) return href;
	const parts = currentSlug.split( '/' );
	parts.pop();
	for ( const part of rawPath.replace( /\.md$/, '' ).split( '/' ) ) {
		if ( part === '.' || part === '' ) continue;
		if ( part === '..' ) parts.pop();
		else parts.push( part );
	}
	let resolved = parts.join( '/' );
	if ( resolved.startsWith( 'repo/docs/' ) ) resolved = resolved.replace( 'repo/docs/', 'repo/' );
	if ( resolved.startsWith( 'docs/' ) ) resolved = resolved.replace( 'docs/', 'repo/' );
	return docBySlug.has( resolved ) ? hrefFor( resolved, rawHash ? `#${ rawHash }` : '' ) : href;
}

export const navSections = [ 'Field guide', 'Developer reference', 'Recipes', 'Migration notes', 'Plans & internals' ]
	.map( ( name ) => ( { name, docs: docs.filter( ( doc ) => doc.section === name ) } ) )
	.filter( ( section ) => section.docs.length );
