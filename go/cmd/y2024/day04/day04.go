package day04

import (
	"fmt"

	"github.com/spf13/cobra"
)

var Day04Cmd = &cobra.Command{
  Use:   "day4",
  Short: "Runs AoC solutions for 2024, day 4",
  Run: func(cmd *cobra.Command, args []string) {
		fmt.Println("2024, Day 3")
  },
}

func init() {
  Day04Cmd.AddCommand(Step1Cmd)
  Day04Cmd.AddCommand(Step2Cmd)
}
