# Bash completion for koji (gojira CLI)
# Install: source this file in ~/.bashrc
#   source /path/to/gojira/completions/koji.bash

_koji_domains="GENERAL"
_koji_statuses="backlog todo in-progress review done"
_koji_types="story bug chore"
_koji_categories="concept pattern flow rule decision"

_koji() {
  local cur prev words cword
  _init_completion || return

  local commands="task sprint epic know list board done mv epics open domain upgrade migrate-links t s e k l ls b domains"
  local task_subcmds="new move assign show edit sync n m a s e"
  local sprint_subcmds="new close n c"
  local epic_subcmds="new list show n l s"
  local know_subcmds="new list show edit dump sync n l s e d"
  local domain_subcmds="list add rm l n remove"

  local know_new_flags="--term -t --domain -d --category -c --ai --help -h"
  local know_list_flags="--domain -d --category -c --ai --help -h"
  local know_dump_flags="--domain -d --category -c --ai --help -h"
  local task_new_flags="--domain -d --title -t --sprint -s --assignee -a --points -p --parent --type --ai --help -h"
  local task_id_flags="--ai --help -h"
  local sprint_new_flags="--id --goal -g --start --end --ai --help -h"
  local epic_new_flags="--domain -d --title -t --ai --help -h"
  local list_flags="--domain -d --status --type -t --assignee -a --sprint -s --all --ai --help -h"
  local board_flags="--domain -d --assignee -a --sprint -s --ai --help -h"
  local global_flags="--ai --help -h"

  # Resolve command aliases
  _koji_resolve_cmd() {
    case "$1" in
      t) echo "task" ;;
      s) echo "sprint" ;;
      e) echo "epic" ;;
      k) echo "know" ;;
      l|ls) echo "list" ;;
      b) echo "board" ;;
      domains) echo "domain" ;;
      *) echo "$1" ;;
    esac
  }

  # Resolve subcommand aliases
  _koji_resolve_sub() {
    local cmd="$1" sub="$2"
    case "$cmd" in
      task)
        case "$sub" in
          n) echo "new" ;; m) echo "move" ;; a) echo "assign" ;; s) echo "show" ;; e) echo "edit" ;;
          *) echo "$sub" ;;
        esac ;;
      sprint)
        case "$sub" in
          n) echo "new" ;; c) echo "close" ;;
          *) echo "$sub" ;;
        esac ;;
      epic)
        case "$sub" in
          n) echo "new" ;; l|ls) echo "list" ;; s) echo "show" ;;
          *) echo "$sub" ;;
        esac ;;
      know)
        case "$sub" in
          n) echo "new" ;; l|ls) echo "list" ;; s) echo "show" ;; e) echo "edit" ;; d) echo "dump" ;;
          *) echo "$sub" ;;
        esac ;;
      domain)
        case "$sub" in
          l|ls) echo "list" ;; n) echo "new" ;; remove) echo "rm" ;;
          *) echo "$sub" ;;
        esac ;;
      *) echo "$sub" ;;
    esac
  }

  if [[ $cword -eq 1 ]]; then
    COMPREPLY=( $(compgen -W "$commands $global_flags" -- "$cur") )
    return
  fi

  local cmd
  cmd=$(_koji_resolve_cmd "${words[1]}")

  case "$cmd" in
    task)
      if [[ $cword -eq 2 ]]; then
        COMPREPLY=( $(compgen -W "$task_subcmds" -- "$cur") )
        return
      fi
      local sub
      sub=$(_koji_resolve_sub task "${words[2]}")
      case "$sub" in
        new)
          case "$prev" in
            --domain|-d) COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
            --type)      COMPREPLY=( $(compgen -W "$_koji_types" -- "$cur") ) ;;
            --title|-t|--sprint|-s|--assignee|-a|--points|-p|--parent) ;;
            *)           COMPREPLY=( $(compgen -W "$task_new_flags" -- "$cur") ) ;;
          esac ;;
        move)
          if [[ $cword -eq 3 ]]; then
            return
          elif [[ $cword -eq 4 ]]; then
            COMPREPLY=( $(compgen -W "$_koji_statuses" -- "$cur") )
          fi ;;
        assign)
          return ;;
        show|edit)
          if [[ $cword -eq 3 ]]; then
            return
          fi
          COMPREPLY=( $(compgen -W "$task_id_flags" -- "$cur") ) ;;
        sync)
          COMPREPLY=( $(compgen -W "$global_flags" -- "$cur") ) ;;
      esac ;;

    sprint)
      if [[ $cword -eq 2 ]]; then
        COMPREPLY=( $(compgen -W "$sprint_subcmds" -- "$cur") )
        return
      fi
      local sub
      sub=$(_koji_resolve_sub sprint "${words[2]}")
      case "$sub" in
        new)
          case "$prev" in
            --id|--goal|-g|--start|--end) ;;
            *) COMPREPLY=( $(compgen -W "$sprint_new_flags" -- "$cur") ) ;;
          esac ;;
        close)
          if [[ $cword -eq 3 ]]; then
            return
          fi
          COMPREPLY=( $(compgen -W "$task_id_flags" -- "$cur") ) ;;
      esac ;;

    epic)
      if [[ $cword -eq 2 ]]; then
        COMPREPLY=( $(compgen -W "$epic_subcmds" -- "$cur") )
        return
      fi
      local sub
      sub=$(_koji_resolve_sub epic "${words[2]}")
      case "$sub" in
        new)
          case "$prev" in
            --domain|-d) COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
            --title|-t)  ;;
            *)           COMPREPLY=( $(compgen -W "$epic_new_flags" -- "$cur") ) ;;
          esac ;;
        list)
          case "$prev" in
            --domain|-d) COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
            *)           COMPREPLY=( $(compgen -W "$_koji_domains --domain -d --ai --help -h" -- "$cur") ) ;;
          esac ;;
        show)
          if [[ $cword -eq 3 ]]; then
            return
          fi
          COMPREPLY=( $(compgen -W "$task_id_flags" -- "$cur") ) ;;
      esac ;;

    list)
      case "$prev" in
        --domain|-d)   COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
        --status)      COMPREPLY=( $(compgen -W "$_koji_statuses" -- "$cur") ) ;;
        --type|-t)     COMPREPLY=( $(compgen -W "$_koji_types" -- "$cur") ) ;;
        --assignee|-a|--sprint|-s) ;;
        *)             COMPREPLY=( $(compgen -W "$list_flags $_koji_domains $_koji_statuses $_koji_types" -- "$cur") ) ;;
      esac ;;

    board)
      case "$prev" in
        --domain|-d)   COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
        --assignee|-a|--sprint|-s) ;;
        *)             COMPREPLY=( $(compgen -W "$board_flags $_koji_domains" -- "$cur") ) ;;
      esac ;;

    know)
      if [[ $cword -eq 2 ]]; then
        COMPREPLY=( $(compgen -W "$know_subcmds" -- "$cur") )
        return
      fi
      local sub
      sub=$(_koji_resolve_sub know "${words[2]}")
      case "$sub" in
        new)
          case "$prev" in
            --domain|-d)   COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
            --category|-c) COMPREPLY=( $(compgen -W "$_koji_categories" -- "$cur") ) ;;
            --term|-t)     ;;
            *)             COMPREPLY=( $(compgen -W "$know_new_flags" -- "$cur") ) ;;
          esac ;;
        list)
          case "$prev" in
            --domain|-d)   COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
            --category|-c) COMPREPLY=( $(compgen -W "$_koji_categories" -- "$cur") ) ;;
            *)             COMPREPLY=( $(compgen -W "$know_list_flags $_koji_domains $_koji_categories" -- "$cur") ) ;;
          esac ;;
        show|edit)
          if [[ $cword -eq 3 ]]; then
            return
          fi
          COMPREPLY=( $(compgen -W "$task_id_flags" -- "$cur") ) ;;
        dump)
          case "$prev" in
            --domain|-d)   COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
            --category|-c) COMPREPLY=( $(compgen -W "$_koji_categories" -- "$cur") ) ;;
            *)             COMPREPLY=( $(compgen -W "$know_dump_flags $_koji_domains $_koji_categories" -- "$cur") ) ;;
          esac ;;
        sync)
          COMPREPLY=( $(compgen -W "$global_flags" -- "$cur") ) ;;
      esac ;;

    domain)
      if [[ $cword -eq 2 ]]; then
        COMPREPLY=( $(compgen -W "$domain_subcmds" -- "$cur") )
        return
      fi
      local sub
      sub=$(_koji_resolve_sub domain "${words[2]}")
      case "$sub" in
        rm) COMPREPLY=( $(compgen -W "$_koji_domains" -- "$cur") ) ;;
      esac ;;

    done|open)
      return ;;

    mv)
      if [[ $cword -eq 2 ]]; then
        return
      elif [[ $cword -eq 3 ]]; then
        COMPREPLY=( $(compgen -W "$_koji_statuses" -- "$cur") )
      fi ;;

    epics)
      COMPREPLY=( $(compgen -W "$_koji_domains --ai --help -h" -- "$cur") ) ;;

    upgrade|migrate-links)
      ;;
  esac
}

complete -F _koji koji
