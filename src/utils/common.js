import { Message, Notification } from 'element-ui'
/**
 * 生成树型结构数据
 * @param {*} pid 父节点id
 * @param {*} list 数据
 * @param {*} pidColumn  爷节点字段名
 * @param {*} idColumn   节点字段名
 * @param {*} orderColumn 排序字段名(如没有，可不传)
 * @returns
 */
export function genTree(pid, list, pidColumn, idColumn, orderColumn) {
  var node = []
  for (var i = 0, len = list.length; i < len; i++) {
    var item = list[i]
    if (item[pidColumn] === pid) {
      var children = genTree(
        item[idColumn],
        list,
        pidColumn,
        idColumn,
        orderColumn
      )
      if (children.length > 0) {
        item.children = children
      }
      node.push(item)
    }
  }
  if (orderColumn) {
    var swap, point
    for (var j = 0, l = node.length; j < l; j++) {
      point = j
      for (var k = j + 1; k < l; k++) {
        if (node[point][orderColumn] > node[k][orderColumn]) {
          point = k
        }
      }
      if (point !== j) {
        swap = node[j]
        node[j] = node[point]
        node[point] = swap
      }
    }
  }
  return node
}

/**
 * 打开消息提醒
 *
 * @param {*} msg
 * @param {*} type success/warning/error/info
 */
export function message(msg, type) {
  Message({
    message: msg || '操作成功',
    type: type || 'success',
    duration: 2000
  })
}

/**
 * 打开notify提醒
 *
 * @param {*} msg
 * @param {*} type success/warning/error/info
 */
export function notify(msg, type) {
  Notification({
    title: '提示',
    message: msg || '操作成功',
    type: type || 'success',
    duration: 2000
  })
}
