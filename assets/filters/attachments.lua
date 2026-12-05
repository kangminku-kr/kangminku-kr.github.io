-- 첨부파일: 글 머리말의 attachments 목록을 본문 맨 위 내려받기 단추로 만든다(2026-12-05).
-- 쓰는 법:
--   attachments:
--     - title: "발제문"
--       file: /files/2022-12-07-kira-forum.pdf
--   또는 파일 경로만 적어도 된다:  attachments: [/files/a.pdf]
local function esc(s) return (s:gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;")) end
function Pandoc(doc)
  local a = doc.meta.attachments
  if not a then return doc end
  local items = {}
  for _, it in ipairs(a) do
    local f, t
    if type(it) == "table" and it.file then
      f = pandoc.utils.stringify(it.file)
      t = it.title and pandoc.utils.stringify(it.title) or nil
    else
      f = pandoc.utils.stringify(it)
    end
    if f ~= "" then
      local name = f:match("[^/]+$") or f
      local ext = (name:match("%.(%w+)$") or "file"):upper()
      t = t or name:gsub("%.%w+$", "")
      items[#items + 1] = string.format('<a class="mk-attach" href="%s" target="_blank" rel="noopener">%s<span class="mk-attach-ext">%s</span></a>', esc(f), esc(t), ext)
    end
  end
  if #items == 0 then return doc end
  local html = '<div class="mk-attachments"><span class="mk-attach-label">첨부파일</span>' .. table.concat(items, "") .. '</div>'
  table.insert(doc.blocks, 1, pandoc.RawBlock("html", html))
  return doc
end
