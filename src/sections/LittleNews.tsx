import penguin from '../assets/small penguin.svg'

export default function LittleNews() {
    return (
        <>
            <header>
                <img className='SmallImage' src={penguin} />
                <h2>Little News</h2>
            </header>
            <article>
                October 2026: I presented a paper on my early work on emerging carbon capture technology at this year's 4S in Toronto: <em>Becoming infrastructural: A genealogy of the commercialization of Direct Air Capture technology</em>. This is part of a closed panel I co-organized with Riley Gold, titled <em>Mediating Carbon: Abstractions, Infrastructures, Imaginaries</em>.
            </article>
            <article>Sept 2026: Celebrating 100 citations, according to Google Scholar!</article>
            <article>
                Aug 2025: Two papers out now: <em><a href="https://dl.acm.org/doi/10.1145/3788065" target="_blank">Locating Risk: Task Designers and the Challenge of Risk Disclosure in RAI Content Work</a></em>, presented at CSCW 2026, and <em><a href="https://dl.acm.org/doi/full/10.1145/3772318.3791558" target="_blank">Worker Discretion Advised: Co-designing Risk Disclosure in Crowdsourced Responsible AI Content Work</a></em>, presented at CHI2026. These projects were led by Alice Qian, and supported by myself, Ziqi Yang, Laura Dabbish, Jina Suh, Mary Gray and Hong Shen.  
            </article>
            <article>
                April 2025: I gave a talk titled <em>From questioning energy to questioning power: Deconstructing 'AI for Sustainability'</em> to members of Seton Hall University's Teaching, Learning, and Technology Roundtable AI subcommittee.
            </article>
        </>
    )
}