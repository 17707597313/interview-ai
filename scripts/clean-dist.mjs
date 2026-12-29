// 打包前清理旧 dist 目录：
// 直接删除旧产物在某些 Windows 环境下可能因文件占用失败，这里改为把旧 dist 移动到系统临时目录备份，保证每次打包产出干净的 dist。
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const distDir = path.resolve(process.cwd(), 'dist')

if (fs.existsSync(distDir)) {
  // 先在项目目录内改名，再尝试移动到系统临时目录（移动失败也不影响打包）
  const backupDir = path.resolve(process.cwd(), `dist__old_${Date.now()}`)
  try {
    fs.renameSync(distDir, backupDir)
    try {
      const tempDir = path.join(os.tmpdir(), `interview-ai-dist-old-${Date.now()}`)
      fs.renameSync(backupDir, tempDir)
      console.log(`[clean-dist] 旧产物已移动到临时目录：${tempDir}`)
    } catch {
      console.log(`[clean-dist] 旧产物已备份为：${path.basename(backupDir)}`)
    }
  } catch (error) {
    console.warn('[clean-dist] 备份旧 dist 失败，将直接覆盖写入：', error.message)
  }
}
