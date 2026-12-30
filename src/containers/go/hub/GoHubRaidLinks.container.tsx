import GoRaidTypeGrid from '../shared/GoRaidTypeGrid.container'

const GoHubRaidLinks = () => {
  return (
    <nav aria-labelledby="go-hub-raid" className="w-full">
      <h2
        id="go-hub-raid"
        className="mb-4 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        타입별 레이드 티어
      </h2>
      <GoRaidTypeGrid />
    </nav>
  )
}

export default GoHubRaidLinks
