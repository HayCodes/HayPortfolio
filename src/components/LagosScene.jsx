// Line drawing behind the phone: rooftops, palms, a mast and a danfo bus.
const Palm = ({ x, y, scale = 1 }) => (
	<g transform={`translate(${x} ${y}) scale(${scale})`}>
		<path d='M0 0C-4-40 2-80 10-112' />
		<path d='M10-112C-6-134-30-134-44-118M10-112C-10-120-30-108-36-90M10-112C8-136 26-152 46-146M10-112C30-128 54-118 60-100M10-112C26-112 38-98 38-80' />
	</g>
);

const LagosScene = () => (
	<svg className='scene' viewBox='0 0 760 460' aria-hidden='true'>
		<circle className='scene-sun' cx='610' cy='120' r='54' />
		<g className='scene-lines'>
			<path d='M0 400H760' />
			<path d='M34 400V268H112V400M112 400V306H176V400M52 290H70M82 290H96M52 316H70M82 316H96M52 342H70M82 342H96M128 330H160M128 354H160' />
			<path d='M196 400V214H252V400M210 236H238M210 260H238M210 284H238M210 308H238M210 332H238M224 214V176' />
			<path d='M560 400V250L600 226L640 250V400M578 272H622M578 298H622M578 324H622M578 350H622' />
			<path d='M664 400V320H744V400M680 342H698M712 342H730M680 366H698M712 366H730' />
			<path d='M520 60q9-10 18 0q9-10 18 0M96 150q8-9 16 0q8-9 16 0M676 200q7-8 14 0q7-8 14 0' />
			<Palm x={16} y={400} scale={0.9} />
			<Palm x={650} y={400} scale={0.8} />
		</g>
		<g className='scene-bus' transform='translate(18 316)'>
			<path className='bus-body' d='M8 88V26Q8 6 28 6H168Q186 6 194 22L208 50Q214 58 214 68V88Z' />
			<path className='bus-dark' d='M8 56H211V62H8ZM8 68H214V74H8Z' />
			<path className='bus-glass' d='M22 18H62V46H22ZM70 18H110V46H70ZM118 18H156V46H118ZM164 18H176Q182 18 185 24L196 46H164Z' />
			<circle className='bus-dark' cx='50' cy='88' r='17' />
			<circle className='bus-dark' cx='172' cy='88' r='17' />
			<circle className='bus-hub' cx='50' cy='88' r='7' />
			<circle className='bus-hub' cx='172' cy='88' r='7' />
		</g>
	</svg>
);

export default LagosScene;
