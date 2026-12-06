import { useEffect, useState } from 'react'
import './App.css'

interface RepositoryCardProps {
  owner: string
  name: string
}

interface GitHubRepository {
  full_name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
}

function isGitHubRepository(value: unknown): value is GitHubRepository {
  if (typeof value !== 'object' || value === null) return false

  const repository = value as Record<string, unknown>

  return (
    typeof repository.full_name === 'string' &&
    (typeof repository.description === 'string' ||
      repository.description === null) &&
    typeof repository.html_url === 'string' &&
    (typeof repository.language === 'string' || repository.language === null) &&
    typeof repository.stargazers_count === 'number'
  )
}

type RepositoryState =
  | { status: 'loading' }
  | { status: 'success'; repository: GitHubRepository }
  | { status: 'error'; message: string }

function RepositoryCard({ owner, name }: RepositoryCardProps) {
  const [state, setState] = useState<RepositoryState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepository(): Promise<void> {
      setState({ status: 'loading' })

      try {
        const response = await fetch(
          `https://api.github.com/repos/${owner}/${name}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data: unknown = await response.json()

        if (!isGitHubRepository(data)) {
          throw new Error("The response didn't match the repository shape")
        }

        if (controller.signal.aborted) return

        setState({ status: 'success', repository: data })
      } catch (error: unknown) {
        if (controller.signal.aborted) return

        const message =
          error instanceof Error ? error.message : 'An unexpected error occurred'
        setState({ status: 'error', message })
      }
    }

    void loadRepository()
    return () => controller.abort()
  }, [owner, name])

  if (state.status === 'loading') {
    return <p role="status">Loading repository...</p>
  }

  if (state.status === 'error') {
    return <p role="alert">Couldn't load the repository: {state.message}</p>
  }

  const { repository } = state

  return (
    <article className="repository-card">
      <p className="eyebrow">GitHub repository</p>
      <h2>{repository.full_name}</h2>
      <p>{repository.description ?? 'No description provided.'}</p>
      <dl>
        <div>
          <dt>Language</dt>
          <dd>{repository.language ?? 'Unknown'}</dd>
        </div>
        <div>
          <dt>Stars</dt>
          <dd>{repository.stargazers_count.toLocaleString()}</dd>
        </div>
      </dl>
      <a href={repository.html_url}>View repository</a>
    </article>
  )
}

function App() {
  return (
    <main>
      <header>
        <p className="eyebrow">React + TypeScript + Vite</p>
        <h1>A typed repository card</h1>
        <p>
          This component fetches live repository data and renders explicit
          loading, error, and success states.
        </p>
      </header>
      <RepositoryCard owner="vercel" name="vercel" />
    </main>
  )
}

export default App