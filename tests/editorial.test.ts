import test from 'node:test'
import assert from 'node:assert/strict'
import {validEditorialHtml} from '../src/lib/editorial.ts'
test('HTML editorial permitido',()=>assert(validEditorialHtml('<p><a href="/blog">Historias</a></p>')))
test('Rechaza marcado activo y protocolos no permitidos',()=>{
 for(const html of ['<script></script>','<img onerror="x">','<a href="javascript:x">x</a>','<iframe></iframe>'])
  assert(!validEditorialHtml(html))
})
