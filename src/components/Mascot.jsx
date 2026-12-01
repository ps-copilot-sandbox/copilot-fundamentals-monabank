// Official GitHub Octocat artwork from the Octodex (https://octodex.github.com),
// stored in /public/brand so the app works offline.
const poses = {
  classic: '/brand/octocat.png',
  jetpack: '/brand/octocat-jetpack.png',
  professor: '/brand/octocat-professor.png',
  riveter: '/brand/octocat-riveter.png',
};

export default function Mascot({ pose = 'classic', alt = 'Mona the Octocat', className = '' }) {
  return <img className={className} src={poses[pose]} alt={alt} draggable="false" />;
}
