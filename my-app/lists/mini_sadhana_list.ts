import { ListType } from "@/components/List"

export interface Steps {
  name: string,
  action: string, 
  count?: number | null,
  timers?: number | null,
  compass?: boolean,
  yt_link?: string,
}
export interface SadhanaDetails{
  id: string, 
  name: string, 
  desc: string,
  steps: Steps[],
}

export const mini_sadhana_list: ListType[] = [
  {id: "ganesh_pooja", name: "Ganesh Pooja", endpoint: "/sadhana/ganesh_pooja"}
]

export const mini_sadhana_details: Record<string, SadhanaDetails> = {
  "ganesh_pooja": {
    id: "ganesh_pooja",
    name: "Ganesh Pooja",
    desc: "The pooja for ganesh ji",
    steps: [
      {
        name: "Pooja video",
        action: "",
        yt_link: "https://www.youtube.com/watch?v=Yuex2EnsGiY",
      }
    ]
  }
}

