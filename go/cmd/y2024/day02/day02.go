package day02

import (
	"fmt"

	"github.com/spf13/cobra"
)

var Day02Cmd = &cobra.Command{
  Use:   "day2",
  Short: "Runs AoC solutions for 2024, day 2",
  Run: func(cmd *cobra.Command, args []string) {
		fmt.Println("2024, Day 2")
  },
}

func init() {
  Day02Cmd.AddCommand(Step1Cmd)
  Day02Cmd.AddCommand(Step2Cmd)
}
